
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { timingSafeEqual } from "node:crypto";

dotenv.config();

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "https://edu-nova-smoky.vercel.app"
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error("Not allowed by CORS"));
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json({ limit: "100kb" }));

const PORT = process.env.PORT || 3001;

const requiredEnv = [
  "SUPABASE_URL",
  "SUPABASE_ANON_KEY",
  "SUPABASE_SERVICE_ROLE_KEY",
  "TEACHER_VERIFICATION_CODE"
];

const missingEnv = requiredEnv.filter(
  key => !process.env[key]
);

if (missingEnv.length > 0) {
  console.error("Missing environment variables:", missingEnv.join(", "));
  process.exit(1);
}

// Admin client: backend only. Never expose its key to the browser.
const adminClient = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false
    }
  }
);

// Create a separate public auth client for each request.
function getAuthClient() {
  return createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_ANON_KEY,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false
      }
    }
  );
}

function isValidTeacherCode(code) {
  if (typeof code !== "string") return false;

  const submitted = Buffer.from(code);
  const expected = Buffer.from(
    process.env.TEACHER_VERIFICATION_CODE
  );

  return (
    submitted.length === expected.length &&
    timingSafeEqual(submitted, expected)
  );
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "EDU NOVA Backend is running!",
    openRouterConfigured: Boolean(process.env.OPENROUTER_API_KEY),
    supabaseConfigured: true
  });
});

// Registration
app.post("/api/auth/register", async (req, res) => {
  let createdUserId;

  try {
    const {
      fullName,
      email,
      password,
      role,
      academicLevel,
      institution,
      verificationCode
    } = req.body;

    if (
      !fullName?.trim() ||
      !email?.trim() ||
      typeof password !== "string" ||
      password.length < 8 ||
      !["student", "teacher"].includes(role)
    ) {
      return res.status(400).json({
        error: "Please provide valid registration details. Password must be at least 8 characters."
      });
    }

    if (
      role === "teacher" &&
      !isValidTeacherCode(verificationCode)
    ) {
      return res.status(403).json({
        error: "Invalid teacher verification code."
      });
    }

    if (role === "student" && !academicLevel) {
      return res.status(400).json({
        error: "Please select your academic level."
      });
    }

    if (role === "teacher" && !institution?.trim()) {
      return res.status(400).json({
        error: "Please enter your institution name."
      });
    }

    const authClient = getAuthClient();

    const { data, error } = await authClient.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          full_name: fullName.trim()
        }
      }
    });

    if (error) {
      return res.status(400).json({
        error: error.message
      });
    }

    if (!data.user) {
      return res.status(400).json({
        error: "Registration could not be completed."
      });
    }

    createdUserId = data.user.id;

    const profile = {
      id: createdUserId,
      full_name: fullName.trim(),
      role,
      academic_level: role === "student" ? academicLevel : null,
      institution: role === "teacher" ? institution.trim() : null
    };

    const { error: profileError } = await adminClient
      .from("profiles")
      .insert(profile);

    if (profileError) {
  console.error("PROFILE INSERT ERROR:", profileError);

  await adminClient.auth.admin.deleteUser(createdUserId);

  return res.status(500).json({
    error: "Profile creation failed. Check backend terminal."
  });
}

    return res.status(201).json({
      success: true,
      message: "Registration successful. Check your email for confirmation.",
      userId: createdUserId,
      emailConfirmationRequired: !data.session
    });

  } catch (error) {
    if (createdUserId) {
      await adminClient.auth.admin.deleteUser(createdUserId);
    }

    console.error("Registration error:", error.message);

    return res.status(500).json({
      error: "Registration failed. Please try again."
    });
  }
});

// Login
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (
      !email?.trim() ||
      typeof password !== "string" ||
      !["student", "teacher"].includes(role)
    ) {
      return res.status(400).json({
        error: "Email, password and valid portal are required."
      });
    }

    const authClient = getAuthClient();

    const { data, error } =
      await authClient.auth.signInWithPassword({
        email: email.trim(),
        password
      });

    if (error || !data.user) {
      return res.status(401).json({
        error: error?.message || "Invalid login details."
      });
    }

    const { data: profile, error: profileError } =
      await adminClient
        .from("profiles")
        .select("id, full_name, role, academic_level, institution")
        .eq("id", data.user.id)
        .single();

    if (profileError || !profile) {
      await authClient.auth.signOut();

      return res.status(403).json({
        error: "User profile not found. Please contact support."
      });
    }

    if (profile.role !== role) {
      await authClient.auth.signOut();

      return res.status(403).json({
        error: "This account does not belong to the selected portal."
      });
    }

    return res.json({
      success: true,
      message: "Login successful.",
      user: {
        id: profile.id,
        fullName: profile.full_name,
        email: data.user.email,
        role: profile.role,
        academicLevel: profile.academic_level,
        institution: profile.institution
      },
      session: data.session
    });

  } catch (error) {
    console.error("Login error:", error.message);

    return res.status(500).json({
      error: "Login failed. Please try again."
    });
  }
});

// AI Assistant
app.post("/api/ai/chat", async (req, res) => {
  try {
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "OpenRouter API key missing."
      });
    }

    const { messages } = req.body;

    if (
      !Array.isArray(messages) ||
      messages.length === 0 ||
      messages.length > 30 ||
      !messages.every(
        m =>
          m &&
          ["user", "assistant"].includes(m.role) &&
          typeof m.content === "string" &&
          m.content.length <= 10000
      )
    ) {
      return res.status(400).json({
        error: "Valid messages are required."
      });
    }

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "X-Title": "EDU NOVA"
        },
        body: JSON.stringify({
          model:
            process.env.OPENROUTER_MODEL ||
            "openai/gpt-4o-mini",
          messages: [
            {
              role: "system",
              content:
                "You are EDU NOVA, an intelligent academic tutor. Explain every topic clearly with examples."
            },
            ...messages
          ]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || "AI request failed."
      });
    }

    const answer = data.choices?.[0]?.message?.content;

    if (typeof answer !== "string") {
      return res.status(502).json({
        error: "AI returned an unexpected response."
      });
    }

    return res.json({
      success: true,
      answer
    });

  } catch (error) {
    console.error("AI error:", error.message);

    return res.status(500).json({
      error: "AI request failed. Please try again."
    });
  }
});

// Generate complete question paper using OpenRouter
app.post("/api/ai/generate-paper", async (req, res) => {
  try {
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "OpenRouter API key missing."
      });
    }

    // Verify logged-in user from Supabase access token
    const authHeader = req.headers.authorization || "";
    const accessToken = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7)
      : "";

    if (!accessToken) {
      return res.status(401).json({
        error: "Login required."
      });
    }

    const authClient = getAuthClient();

    const {
      data: { user },
      error: authError
    } = await authClient.auth.getUser(accessToken);

    if (authError || !user) {
      return res.status(401).json({
        error: "Invalid or expired login session."
      });
    }

    // Verify teacher role
    const { data: profile, error: profileError } = await adminClient
      .from("profiles")
      .select("id, role")
      .eq("id", user.id)
      .maybeSingle();

    if (profileError) throw profileError;

    if (!profile || profile.role !== "teacher") {
      return res.status(403).json({
        error: "Only verified teacher accounts can generate question papers."
      });
    }

    const {
      subject,
      academicLevel,
      difficulty,
      questionFormat,
      questionCount,
      totalMarks
    } = req.body;

    if (
      typeof subject !== "string" ||
      !subject.trim() ||
      typeof academicLevel !== "string" ||
      !["Easy", "Medium", "Hard"].includes(difficulty) ||
      !["MCQ", "Short Answer", "Long Answer", "Mixed"].includes(questionFormat) ||
      !Number.isInteger(questionCount) ||
      questionCount < 1 ||
      questionCount > 50 ||
      !Number.isInteger(totalMarks) ||
      totalMarks < 1 ||
      totalMarks > 500
    ) {
      return res.status(400).json({
        error: "Please provide valid question paper settings."
      });
    }

    const prompt = `
Create a complete academic question paper.

Subject: ${subject.trim()}
Academic Level: ${academicLevel}
Difficulty: ${difficulty}
Question Format: ${questionFormat}
Number of Questions: ${questionCount}
Total Marks: ${totalMarks}

Requirements:
1. Generate exactly ${questionCount} questions.
2. Total marks of all questions must equal ${totalMarks}.
3. Questions must match the subject and academic level.
4. Follow the selected difficulty.
5. For MCQ questions, provide exactly four options.
6. For short and long answer questions, do not provide options.
7. Include a correct answer and a short explanation for every question.
8. Distribute marks sensibly.
9. Do not include markdown fences.
10. Return valid JSON only.

Use this exact JSON structure:
{
  "title": "Question Paper Title",
  "instructions": ["Instruction 1", "Instruction 2"],
  "questions": [
    {
      "number": 1,
      "type": "MCQ",
      "question": "Question text",
      "options": ["A", "B", "C", "D"],
      "marks": 2,
      "answer": "Correct answer",
      "explanation": "Explanation"
    }
  ]
}
`;

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "X-Title": "EDU NOVA Question Paper Studio"
        },
        body: JSON.stringify({
          model:
            process.env.OPENROUTER_MODEL ||
            "openai/gpt-4o-mini",
          temperature: 0.4,
          messages: [
            {
              role: "system",
              content:
                "You are EDU NOVA's academic examination paper generator. Return only valid JSON matching the requested schema."
            },
            {
              role: "user",
              content: prompt
            }
          ]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("OpenRouter error:", data.error);

      return res.status(502).json({
        error: data.error?.message || "Question generation failed."
      });
    }

    let content = data.choices?.[0]?.message?.content;

    if (Array.isArray(content)) {
      content = content
        .map(item => item.text || "")
        .join("");
    }

    if (typeof content !== "string" || !content.trim()) {
      return res.status(502).json({
        error: "AI returned an empty question paper."
      });
    }

    // Remove accidental Markdown fences
    content = content
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();

    let paper;

    try {
      paper = JSON.parse(content);
    } catch {
      console.error("Invalid AI JSON:", content);

      return res.status(502).json({
        error: "AI returned an invalid paper format. Please generate again."
      });
    }

    if (
      !paper ||
      !Array.isArray(paper.questions) ||
      paper.questions.length !== questionCount
    ) {
      return res.status(502).json({
        error: "AI did not generate the requested number of questions."
      });
    }

    let marksSum = 0;

    for (let i = 0; i < paper.questions.length; i++) {
      const question = paper.questions[i];

      if (
        typeof question.question !== "string" ||
        !question.question.trim() ||
        !Number.isFinite(question.marks) ||
        question.marks <= 0 ||
        typeof question.answer !== "string"
      ) {
        return res.status(502).json({
          error: `Question ${i + 1} has invalid data. Please generate again.`
        });
      }

      if (
        question.type === "MCQ" &&
        (!Array.isArray(question.options) ||
          question.options.length !== 4)
      ) {
        return res.status(502).json({
          error: `Question ${i + 1} does not have four MCQ options.`
        });
      }

      marksSum += question.marks;
      question.number = i + 1;
    }

    if (marksSum !== totalMarks) {
      return res.status(502).json({
        error: `Generated marks total ${marksSum}, but requested total was ${totalMarks}. Please generate again.`
      });
    }

    return res.json({
      success: true,
      paper: {
        title:
          paper.title ||
          `${subject.trim()} Question Paper`,
        instructions: Array.isArray(paper.instructions)
          ? paper.instructions
          : [],
        questions: paper.questions
      }
    });

  } catch (error) {
    console.error("Question paper generation error:", error);

    return res.status(500).json({
      error: "Question paper generation failed. Please try again."
    });
  }
});

app.listen(PORT, () => {
  console.log(`EDU NOVA Backend running on port ${PORT}`);
});
