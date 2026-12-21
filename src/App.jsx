import React, { useEffect, useMemo, useState } from 'react'
import { Routes, Route, Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import * as Icons from 'lucide-react'

import { supabase } from './lib/supabase'

import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'

import 'highlight.js/styles/github-dark.css'
import {
  ArrowRight, ArrowUpRight, BookOpen, Brain, Check, ChevronDown, CircleHelp, Clock3,
  GraduationCap, Menu, Moon, Play, Sparkles, X, Zap
} from 'lucide-react'
import { studentNav, teacherNav, features } from './data'

const Icon = ({ name, size = 19, ...props }) => {
  const Comp = Icons[name] || Icons.Sparkles
  return <Comp size={size} strokeWidth={1.8} {...props} />
}
const isDemo =
  new URLSearchParams(window.location.search).get('demo') === 'true'

function Brand({ light = false }) {
  return <Link to="/" className={`brand ${light ? 'brand-light' : ''}`}>
    <span className="brand-mark"><GraduationCap size={21} /></span>
    <span>EDU<span className="brand-accent">NOVA</span><small>LEARN BEYOND LIMITS</small></span>
  </Link>
}


function Landing() {
  return (
    <main className="landing">
      <header className="topbar">
        <Brand />

        <nav className="top-links">
          <a href="#features">Platform</a>
          <a href="#about">Our approach</a>
          <a href="#pathways">For everyone</a>
        </nav>

        <Link to="/choose-role" className="nav-cta">
          Enter platform <ArrowUpRight size={16} />
        </Link>
      </header>

      <section className="hero">
        <div className="hero-art">
          <div className="hero-copy">
            <span className="hero-stamp">
              A NEW WAY TO LEARN
            </span>

            <h1>
              Learn Beyond
              <br />
              <em>Limits.</em>
            </h1>

            <p className="hero-sub">
              One intelligent space for study, practice, focus
              and academic support — for students and teachers.
            </p>

            <div className="hero-actions">
              <Link to="/choose-role" className="hero-button">
                Explore EDU NOVA <ArrowRight size={18} />
              </Link>

              <a href="#features" className="hero-secondary">
                Explore features
              </a>
            </div>

            <div className="hero-highlights">
              <div>
                <BookOpen size={21} />
                <span>
                  <b>For Students</b>
                  <small>Learn · Practice · Grow</small>
                </span>
              </div>

              <div>
                <GraduationCap size={21} />
                <span>
                  <b>For Teachers</b>
                  <small>Create · Evaluate · Guide</small>
                </span>
              </div>

              <div>
                <Zap size={21} />
                <span>
                  <b>AI Powered</b>
                  <small>Study · Generate · Check</small>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="intro-section" id="about">
        <div className="section-kicker">
          <span>01</span> / A NEW LEARNING EXPERIENCE
        </div>

        <div className="intro-grid">
          <h2>
            More than a study app.
            <br />
            <span>A space to move forward.</span>
          </h2>

          <div>
            <p>
              EDU NOVA brings learning, focus and academic
              support together. Spend less time switching
              between tools and more time understanding
              what matters.
            </p>

            <Link to="/choose-role" className="text-link">
              Find your learning space
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="feature-section" id="features">
        <div className="section-heading">
          <div>
            <div className="section-kicker">
              <span>02</span> / THE PLATFORM
            </div>

            <h2>
              Everything you need.
              <br />
              <span>In one clear direction.</span>
            </h2>
          </div>

          <p>
            Thoughtful tools for every step of the learning journey.
          </p>
        </div>

        <div className="feature-grid">
          {features.map((f, i) => (
            <article
              className={`feature-card feature-${i + 1}`}
              key={f.number}
            >
              <div className="feature-top">
                <span>{f.number} / 06</span>
                <Icon name={f.icon} size={24} />
              </div>

              <div>
                <span className="feature-tag">{f.tag}</span>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>

              <span className="feature-arrow">
                <ArrowUpRight size={18} />
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="pathways" id="pathways">
        <div className="section-kicker light">
          <span>03</span> / YOUR SPACE
        </div>

        <h2>
          One platform.
          <br />
          <i>Two perspectives.</i>
        </h2>

        <div className="pathway-cards">
          <Link to="/choose-role" className="pathway-card student-path">
            <span className="pathway-icon">
              <BookOpen />
            </span>

            <div>
              <small>FOR THE CURIOUS</small>
              <h3>Student portal</h3>
              <p>
                Build habits, explore ideas and take charge
                of your learning.
              </p>
            </div>

            <ArrowUpRight className="path-arrow" />
          </Link>

          <Link to="/choose-role" className="pathway-card teacher-path">
            <span className="pathway-icon">
              <GraduationCap />
            </span>

            <div>
              <small>FOR THE INSPIRING</small>
              <h3>Teacher portal</h3>
              <p>
                Create assessments, review answers and
                support every learner.
              </p>
            </div>

            <ArrowUpRight className="path-arrow" />
          </Link>
        </div>
      </section>

      <section className="closing-cta">
        <div>
          <span className="section-kicker">
            <span>04</span> / BEGIN HERE
          </span>

          <h2>
            Your next chapter
            <br />
            starts with a question.
          </h2>
        </div>

        <Link to="/choose-role" className="round-link">
          Enter EDU NOVA <ArrowUpRight />
        </Link>
      </section>

      <Footer />
    </main>
  )
}


function Footer() {
  return <footer className="footer"><Brand light/><span>© {new Date().getFullYear()} EDU NOVA. Built for the next generation of learners.</span><a href="#top">Back to top ↑</a></footer>
}

function RoleChoice() {
  return <div className="auth-shell">
    <div className="auth-aside"><Brand light/><div className="auth-aside-copy"><span className="eyebrow light">WELCOME TO EDU NOVA</span><h1>Choose the<br/><i>way you learn.</i></h1><p>A thoughtful space designed around the people who teach and the people who learn.</p></div><div className="auth-aside-foot">LEARN BEYOND LIMITS · 2026</div></div>
    <div className="auth-main"><Link to="/" className="back-link">← Back to home</Link><div className="role-content"><span className="section-kicker"><span>01</span> / SELECT YOUR PORTAL</span><h2>How will you use<br/>EDU NOVA?</h2><p className="muted">Choose your role to continue to the right experience.</p>
      <div className="role-options">
        <Link to="/auth/student" className="role-option"><span className="role-symbol"><BookOpen/></span><span><b>I'm a student</b><small>Learn, practise and track your progress.</small></span><ArrowRight/></Link>
        <Link to="/auth/teacher" className="role-option"><span className="role-symbol terracotta"><GraduationCap/></span><span><b>I'm a teacher</b><small>Create papers, assess and guide learners.</small></span><ArrowRight/></Link>
      </div><div className="auth-note"><CircleHelp size={16}/> Your portal determines which tools and workspace you see.</div>
    </div></div>
  </div>
}


function AuthPage({ role }) {
  const [mode, setMode] = useState('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [academicLevel, setAcademicLevel] = useState('')
  const [institution, setInstitution] = useState('')
  const [verificationCode, setVerificationCode] = useState('')
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()
const enterDemo = () => {
  if (role === 'student') {
    navigate('/student?demo=true')
  }
}
  const submit = async (e) => {
    e.preventDefault()
    setNotice('')
    setLoading(true)

    try {
      if (mode === 'register') {
        const payload = {
          fullName: name,
          email,
          password,
          role,
          academicLevel: role === 'student' ? academicLevel : null,
          institution: role === 'teacher' ? institution : null,
          verificationCode: role === 'teacher' ? verificationCode : null
        }

        const response = await fetch('https://edu-nova-zzr9.onrender.com/api/auth/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || 'Registration failed')
        }

        setNotice(data.message || 'Registration successful. Check your email.')
        setMode('login')
        setPassword('')
        setVerificationCode('')
      } else {
        const response = await fetch('https://edu-nova-zzr9.onrender.com/api/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email,
            password,
            role
          })
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || 'Login failed')
        }

        if (!data.session?.access_token || !data.session?.refresh_token) {
          throw new Error('Login session was not returned. Please try again.')
        }

        const { error: sessionError } = await supabase.auth.setSession({
          access_token: data.session.access_token,
          refresh_token: data.session.refresh_token
        })

        if (sessionError) {
          throw sessionError
        }

        navigate(role === 'student' ? '/student' : '/teacher')
      }
    } catch (error) {
      setNotice(error.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-aside">
        <Brand light />
        <div className="auth-aside-copy">
          <span className="eyebrow light">{role.toUpperCase()} PORTAL</span>
          <h1>Make room<br />for <i>progress.</i></h1>
          <p>Your learning space is ready when you are.</p>
        </div>
        <div className="auth-aside-foot">
          EDU NOVA · YOUR INTELLIGENT LEARNING COMPANION
        </div>
      </div>

      <div className="auth-main">
        <Link to="/choose-role" className="back-link">← Change portal</Link>

        <div className="auth-form-wrap">
          <span className="section-kicker">
            <span>02</span> / {role.toUpperCase()} ACCESS
          </span>

          <h2>{mode === 'login' ? 'Welcome back.' : 'Create your account.'}</h2>

          <p className="muted">
            {mode === 'login'
              ? 'Sign in to continue your learning journey.'
              : 'Set up your EDU NOVA profile.'}
          </p>

          <div className="auth-tabs">
            <button
              type="button"
              className={mode === 'login' ? 'active' : ''}
              onClick={() => {
                setMode('login')
                setNotice('')
              }}
            >
              Login
            </button>

            <button
              type="button"
              className={mode === 'register' ? 'active' : ''}
              onClick={() => {
                setMode('register')
                setNotice('')
              }}
            >
              Create account
            </button>
          </div>

          <form onSubmit={submit} className="auth-form">
            {mode === 'register' && (
              <label>
                Full name
                <input
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Your name"
                />
              </label>
            )}

            <label>
              Email address
              <input
                required
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </label>

            <label>
              Password
              <input
                required
                type="password"
                minLength={8}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="At least 8 characters"
              />
            </label>

            {role === 'student' && mode === 'register' && (
              <label>
                Academic level
                <select
                  required
                  value={academicLevel}
                  onChange={e => setAcademicLevel(e.target.value)}
                >
                  <option value="">Select your level</option>
                  <option value="Class 1–12">Class 1–12</option>
                  <option value="College / Undergraduate">College / Undergraduate</option>
                  <option value="Postgraduate">Postgraduate</option>
                </select>
              </label>
            )}

            {role === 'teacher' && mode === 'register' && (
              <>
                <label>
                  Institution / organisation
                  <input
                    required
                    value={institution}
                    onChange={e => setInstitution(e.target.value)}
                    placeholder="School or college name"
                  />
                </label>

                <label>
                  Teacher verification code
                  <input
                    required
                    type="password"
                    value={verificationCode}
                    onChange={e => setVerificationCode(e.target.value)}
                    placeholder="Enter your teacher code"
                  />
                </label>
              </>
            )}

            <button
              className="primary-button full"
              type="submit"
              disabled={loading}
            >
              {loading
                ? 'Please wait...'
                : mode === 'login'
                  ? 'Continue to dashboard'
                  : 'Create account'}
              <ArrowRight size={17} />
            </button>
          </form>
          {role === 'student' && (
  <button
    type="button"
    className="soft-button full"
    onClick={enterDemo}
    style={{ marginTop: '14px' }}
  >
    Enter Student Demo Dashboard
    <ArrowRight size={17} />
  </button>
)}

          {notice && (
            <div className="notice" role="status">
              {notice}
            </div>
          )}

          <p className="auth-disclaimer">
            By continuing, you agree to use EDU NOVA responsibly
            and protect your account credentials.
          </p>
        </div>
      </div>
    </div>
  )
}


function extractCodeText(node) {
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node)
  }

  if (Array.isArray(node)) {
    return node.map(extractCodeText).join('')
  }

  if (React.isValidElement(node)) {
    return extractCodeText(node.props.children)
  }

  return ''
}

function MarkdownCodeBlock({ children, ...props }) {
  const codeText = extractCodeText(children)
  const [copied, setCopied] = useState(false)

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(codeText)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch (error) {
      console.error('Copy failed:', error)
      setCopied(false)
    }
  }

  return (
    <div className="ai-code-wrapper">
      <div className="ai-code-header">
        <span>CODE</span>
        <button type="button" onClick={copyCode}>
          {copied ? 'Copied!' : 'Copy code'}
        </button>
      </div>

      <pre {...props}>{children}</pre>
    </div>
  )
}


function AIMessage({ content }) {
  return (
    <div className="ai-markdown">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          pre: MarkdownCodeBlock
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
function DashboardLayout({ role }) {
  const nav = role === 'student' ? studentNav : teacherNav
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [userName, setUserName] = useState(
  role === 'student' ? 'Student' : 'Teacher'
)
  const [taskInput, setTaskInput] = useState('')
  const [tasks, setTasks] = useState([{text:'Review today’s learning goals',done:false},{text:'Complete one practice session',done:true}])
  const [seconds, setSeconds] = useState(25*60)
  const [running, setRunning] = useState(false)
  const [query, setQuery] = useState('')
  const [chat, setChat] = useState([])
  const [message, setMessage] = useState('')
  const [chatLoading, setChatLoading] = useState(false)
  
const [paperLevel, setPaperLevel] = useState('College')
const [difficulty, setDifficulty] = useState('Medium')
const [subject, setSubject] = useState('Mathematics')
const [questionFormat, setQuestionFormat] = useState('Mixed')
const [questionCount, setQuestionCount] = useState(10)
const [totalMarks, setTotalMarks] = useState(50)

const [generated, setGenerated] = useState(false)
const [generatedPaper, setGeneratedPaper] = useState(null)
const [generatingPaper, setGeneratingPaper] = useState(false)

const [paperNotice, setPaperNotice] = useState('')
const [savedPapers, setSavedPapers] = useState([])
const [papersLoading, setPapersLoading] = useState(false)
const [papersNotice, setPapersNotice] = useState('')
const [selectedPaper, setSelectedPaper] = useState(null)
const [savingPaper, setSavingPaper] = useState(false)

  const [quizAnswer, setQuizAnswer] = useState('')
  const [quizSubmitted, setQuizSubmitted] = useState(false)
  const navigate = useNavigate()

useEffect(() => {
  let active = true

  const loadUserName = async () => {
    if (isDemo) {
      setUserName('Student')
      return
    }

    try {
      const {
        data: { user },
        error
      } = await supabase.auth.getUser()

      if (error) throw error

      if (!user) return

      // First try the Supabase profiles table
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('full_name')
        .eq('id', user.id)
        .maybeSingle()

      if (profileError) {
        console.error('Profile name fetch error:', profileError)
      }

      const name =
        profile?.full_name ||
        user.user_metadata?.full_name ||
        user.email?.split('@')[0] ||
        (role === 'student' ? 'Student' : 'Teacher')

      if (active) {
        setUserName(name)
      }
    } catch (error) {
      console.error('Username fetch error:', error)
    }
  }

  loadUserName()

  return () => {
    active = false
  }
}, [role, isDemo])

  useEffect(()=>{ if(!running) return; const id=setInterval(()=>setSeconds(s=>s>0?s-1:0),1000); return ()=>clearInterval(id)},[running])
  useEffect(()=>{ if(seconds===0) setRunning(false) },[seconds])
    useEffect(() => {
  if (role === 'teacher') {
    loadQuestionPapers()
  }
}, [role])
  const current = nav.find(n=>n.path===location.pathname) || nav[0]
  const format = n => `${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`
  const addTask = e => { e.preventDefault(); if(taskInput.trim()){setTasks([...tasks,{text:taskInput.trim(),done:false}]);setTaskInput('')} }

const loadQuestionPapers = async () => {
  setPapersLoading(true)
  setPapersNotice('')

  try {
    const { data: { user }, error: userError } =
      await supabase.auth.getUser()

    if (userError || !user) {
      throw new Error('Please login again.')
    }

    const { data, error } = await supabase
      .from('question_papers')
      .select('*')
      .eq('teacher_id', user.id)
      .order('created_at', { ascending: false })

    if (error) throw error

    setSavedPapers(data || [])
  } catch (error) {
    setPapersNotice(error.message || 'Could not load papers.')
  } finally {
    setPapersLoading(false)
  }
}

const deleteQuestionPaper = async (paperId) => {
  const confirmed = window.confirm(
    'Are you sure you want to delete this question paper?'
  )

  if (!confirmed) return

  try {
    const { data: { user }, error: userError } =
      await supabase.auth.getUser()

    if (userError || !user) {
      throw new Error('Please login again.')
    }

    const { error } = await supabase
      .from('question_papers')
      .delete()
      .eq('id', paperId)
      .eq('teacher_id', user.id)

    if (error) throw error

    setSavedPapers(prev => prev.filter(p => p.id !== paperId))

    if (selectedPaper?.id === paperId) {
      setSelectedPaper(null)
    }

    setPapersNotice('Question paper deleted successfully.')
  } catch (error) {
    setPapersNotice(error.message || 'Could not delete paper.')
  }
}


const generateQuestionPaper = async () => {
  setPaperNotice('')
  setGeneratedPaper(null)
  setGenerated(false)

  if (!subject.trim()) {
    setPaperNotice('Please enter a subject.')
    return
  }

  if (
    !Number.isInteger(Number(questionCount)) ||
    Number(questionCount) < 1 ||
    Number(questionCount) > 50 ||
    !Number.isInteger(Number(totalMarks)) ||
    Number(totalMarks) < 1 ||
    Number(totalMarks) > 500
  ) {
    setPaperNotice('Please enter valid question and marks values.')
    return
  }

  setGeneratingPaper(true)

  try {
    const {
      data: { session },
      error: sessionError
    } = await supabase.auth.getSession()

    if (sessionError) throw sessionError

    if (!session?.access_token) {
      throw new Error('Please login again.')
    }

    const response = await fetch(
      'https://edu-nova-zzr9.onrender.com/api/ai/generate-paper',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.access_token}`
        },
        body: JSON.stringify({
          subject: subject.trim(),
          academicLevel: paperLevel,
          difficulty,
          questionFormat,
          questionCount: Number(questionCount),
          totalMarks: Number(totalMarks)
        })
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || 'Question generation failed.')
    }

    if (!data.paper?.questions?.length) {
      throw new Error('No questions were generated.')
    }

    setGeneratedPaper(data.paper)
    setGenerated(true)
    setPaperNotice('Question paper generated successfully!')
  } catch (error) {
    console.error('Generate paper error:', error)
    setPaperNotice(error.message || 'Could not generate question paper.')
  } finally {
    setGeneratingPaper(false)
  }
}

const saveQuestionPaper = async () => {
  if (!generatedPaper?.questions?.length) {
    setPaperNotice('Generate a question paper first.')
    return
  }

  setSavingPaper(true)
  setPaperNotice('')

  try {
    const {
      data: { user },
      error: userError
    } = await supabase.auth.getUser()

    if (userError || !user) {
      throw new Error('Please login again.')
    }

    const {
      data: profile,
      error: profileError
    } = await supabase
      .from('profiles')
      .select('id, role')
      .eq('id', user.id)
      .maybeSingle()

    if (profileError) throw profileError

    if (profile?.role !== 'teacher') {
      throw new Error('Only teacher accounts can save papers.')
    }

    const { data, error } = await supabase
      .from('question_papers')
      .insert({
        teacher_id: user.id,
        title: generatedPaper.title,
        subject: subject.trim(),
        academic_level: paperLevel,
        difficulty,
        question_count: Number(questionCount),
        total_marks: Number(totalMarks),
        questions: {
          instructions: generatedPaper.instructions || [],
          items: generatedPaper.questions
        }
      })
      .select()
      .single()

    if (error) throw error

    setSavedPapers(prev => [data, ...prev])
    setPaperNotice('Complete question paper saved successfully!')
  } catch (error) {
    console.error('Save paper error:', error)
    setPaperNotice(error.message || 'Could not save question paper.')
  } finally {
    setSavingPaper(false)
  }
}


  const toggleTask = i => setTasks(tasks.map((t,j)=>j===i?{...t,done:!t.done}:t))
  const sendChat = async (e) => {
    e.preventDefault()
    const userMessage = message.trim()
    if (!userMessage || chatLoading) return

    setChat(prev => [...prev, { from: 'you', text: userMessage }])
    setMessage('')
    setChatLoading(true)

    try {
      const response = await fetch('https://edu-nova-zzr9.onrender.com/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [{ role: 'user', content: userMessage }]
        })
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'AI request failed')
      if (!data.answer) throw new Error('The AI returned an empty response')

      setChat(prev => [...prev, { from: 'ai', text: data.answer }])
    } catch (error) {
      setChat(prev => [...prev, { from: 'ai', text: `Error: ${error.message}` }])
    } finally {
      setChatLoading(false)
    }
  }
  const page = location.pathname.split('/')[2] || 'overview'

 
const renderContent = () => {
  if (role === 'student' && page === 'focus') {
    return (
      <div className="content-grid">
        <section className="panel timer-panel">
          <span className="eyebrow">FOCUS STUDIO</span>
          <h2>Make time for what matters.</h2>
          <div className="timer-ring">
            <div>
              <strong>{format(seconds)}</strong>
              <span>FOCUS SESSION</span>
            </div>
          </div>
          <div className="timer-controls">
            <button className="primary-button" onClick={() => setRunning(!running)}>
              {running ? 'Pause session' : seconds === 0 ? 'Session complete' : 'Start focus'}
              <Play size={16} />
            </button>
            <button className="soft-button" onClick={() => {
              setRunning(false)
              setSeconds(25 * 60)
            }}>
              Reset
            </button>
          </div>
          <div className="dnd-note">
            <Moon size={18} />
            <span>
              <b>Before you begin</b>
              <small>Consider turning on Do Not Disturb to reduce interruptions. EDU NOVA cannot change your device setting automatically.</small>
            </span>
          </div>
        </section>

        <section className="panel">
          <PanelTitle title="Session guide" sub="A simple rhythm for deep work" />
          <div className="guide-list">
            <p><b>01</b> Choose one clear study goal.</p>
            <p><b>02</b> Silence notifications on your device.</p>
            <p><b>03</b> Focus until the timer ends.</p>
            <p><b>04</b> Take a short break and reflect.</p>
          </div>
        </section>
      </div>
    )
  }

  if (role === 'student' && page === 'tasks') {
    return (
      <section className="panel">
        <PanelTitle title="Your task list" sub="Keep your next steps clear." />
        <form className="task-form" onSubmit={addTask}>
          <input
            value={taskInput}
            onChange={e => setTaskInput(e.target.value)}
            placeholder="Add a study task..."
          />
          <button className="primary-button">
            Add task <ArrowRight size={16} />
          </button>
        </form>
        <div className="task-list">
          {tasks.map((t, i) => (
            <label className={`task-row ${t.done ? 'done' : ''}`} key={i}>
              <input
                type="checkbox"
                checked={t.done}
                onChange={() => toggleTask(i)}
              />
              <span>{t.text}</span>
              <small>{t.done ? 'COMPLETED' : 'TO DO'}</small>
            </label>
          ))}
        </div>
      </section>
    )
  }

  if (role === 'student' && page === 'assistant') {
    return (
      <section className="panel assistant-panel">
        <PanelTitle
          title="AI study companion"
          sub="Ask a question, explore a concept or work through a problem."
        />
        <div className="chat-area">
          {chat.length === 0 ? (
            <div className="chat-empty">
              <span className="chat-icon"><Sparkles /></span>
              <h3>What are you curious about?</h3>
              <p>Start with a question. Your connected AI assistant will help you explore it step by step.</p>
              <div className="suggestions">
                {['Explain a difficult concept', 'Help me solve a problem', 'Create a quick revision plan'].map(s => (
                  <button type="button" key={s} onClick={() => setMessage(s)}>
                    {s} <ArrowUpRight size={14} />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            chat.map((m, i) => (
              <div className={`chat-bubble ${m.from}`} key={i}>
                <small>{m.from === 'ai' ? 'EDU NOVA AI' : 'YOU'}</small>
                {m.from === 'ai' ? <AIMessage content={m.text} /> : m.text}
              </div>
            ))
          )}
          {chatLoading && (
            <div className="chat-bubble ai">
              <small>EDU NOVA AI</small>
              Thinking...
            </div>
          )}
        </div>
        <form className="chat-form" onSubmit={sendChat}>
          <input
            value={message}
            onChange={e => setMessage(e.target.value)}
            placeholder="Ask your study question..."
          />
          <button className="send-button" type="submit" disabled={chatLoading || !message.trim()}>
            <ArrowRight />
          </button>
        </form>
      </section>
    )
  }

  

if (page === 'papers') {
  return (
    <section className="panel">
      <PanelTitle
        title={role === 'teacher' ? 'Question Paper Studio' : 'Practice Question Papers'}
        sub="Generate complete academic question papers with EDU NOVA AI."
      />

      <div className="form-grid">
        <label>
          Academic level
          <select value={paperLevel} onChange={e => setPaperLevel(e.target.value)}>
            <option>Class 1–12</option>
            <option>College</option>
            <option>Postgraduate</option>
          </select>
        </label>

        <label>
          Subject
          <input
            value={subject}
            onChange={e => setSubject(e.target.value)}
            placeholder="Enter subject"
          />
        </label>

        <label>
          Difficulty
          <select value={difficulty} onChange={e => setDifficulty(e.target.value)}>
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
        </label>

        <label>
          Question format
          <select value={questionFormat} onChange={e => setQuestionFormat(e.target.value)}>
            <option value="Mixed">Mixed question types</option>
            <option value="MCQ">MCQ</option>
            <option value="Short Answer">Short answer</option>
            <option value="Long Answer">Long answer</option>
          </select>
        </label>

        <label>
          Number of questions
          <input
            type="number"
            min="1"
            max="50"
            value={questionCount}
            onChange={e => setQuestionCount(Number(e.target.value))}
          />
        </label>

        <label>
          Total marks
          <input
            type="number"
            min="1"
            max="500"
            value={totalMarks}
            onChange={e => setTotalMarks(Number(e.target.value))}
          />
        </label>
      </div>

      {role === 'teacher' && (
        <button
          type="button"
          className="primary-button"
          onClick={generateQuestionPaper}
          disabled={generatingPaper}
        >
          {generatingPaper ? 'Generating question paper...' : 'Generate Question Paper'}
          <Sparkles size={17} />
        </button>
      )}

      {paperNotice && <div className="notice" role="status">{paperNotice}</div>}

      {generatedPaper && (
        <section className="panel" style={{ marginTop: '24px' }}>
          <div className="panel-title">
            <div>
              <h2>{generatedPaper.title}</h2>
              <p>AI-generated question paper preview</p>
            </div>
            <span className="panel-spark"><Sparkles size={18} /></span>
          </div>

          <div className="paper-preview">
            <p><b>Subject:</b> {subject}</p>
            <p><b>Academic Level:</b> {paperLevel}</p>
            <p><b>Difficulty:</b> {difficulty}</p>
            <p><b>Total Questions:</b> {generatedPaper.questions.length}</p>
            <p><b>Total Marks:</b> {totalMarks}</p>

            <hr />

            <h3>Instructions</h3>
            {generatedPaper.instructions?.length ? (
              <ol>
                {generatedPaper.instructions.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ol>
            ) : (
              <p>Answer all questions.</p>
            )}

            <hr />

            <h3>Questions</h3>
            {generatedPaper.questions.map((question, index) => (
              <article
                key={index}
                className="panel"
                style={{ marginTop: '14px' }}
              >
                <p><b>Q{index + 1}. {question.question}</b></p>
                <p><small>{question.type} · {question.marks} marks</small></p>

                {question.type === 'MCQ' && (
                  <ol type="A">
                    {question.options?.map((option, optionIndex) => (
                      <li key={optionIndex}>{option}</li>
                    ))}
                  </ol>
                )}

                <details style={{ marginTop: '12px' }}>
                  <summary>View answer and explanation</summary>
                  <p><b>Answer:</b> {question.answer}</p>
                  <p><b>Explanation:</b> {question.explanation}</p>
                </details>
              </article>
            ))}
          </div>

          {role === 'teacher' && (
            <button
              type="button"
              className="primary-button"
              onClick={saveQuestionPaper}
              disabled={savingPaper}
              style={{ marginTop: '20px' }}
            >
              {savingPaper ? 'Saving paper...' : 'Save Complete Question Paper'}
            </button>
          )}
        </section>
      )}

      {role === 'teacher' && (
        <section className="panel" style={{ marginTop: '24px' }}>
          <PanelTitle
            title="My Created Papers"
            sub="All your saved question papers in one place."
          />

          {papersNotice && <div className="notice">{papersNotice}</div>}

          {papersLoading ? (
            <p>Loading your papers...</p>
          ) : savedPapers.length === 0 ? (
            <div className="notice">
              No question papers created yet. Create your first paper above.
            </div>
          ) : (
            <div className="task-list">
              {savedPapers.map(paper => (
                <div className="task-row" key={paper.id}>
                  <div style={{ flex: 1 }}>
                    <b>{paper.title}</b>
                    <p>{paper.subject} · {paper.academic_level} · {paper.difficulty}</p>
                    <small>{paper.question_count} Questions · {paper.total_marks} Marks</small>
                    <br />
                    <small>
                      Created: {new Date(paper.created_at).toLocaleDateString('en-IN')}
                    </small>
                  </div>

                  <button
                    type="button"
                    className="soft-button"
                    onClick={() => setSelectedPaper(paper)}
                  >
                    View
                  </button>

                  <button
                    type="button"
                    className="soft-button"
                    onClick={() => deleteQuestionPaper(paper.id)}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}

          {selectedPaper && (
            <div className="panel" style={{ marginTop: '20px' }}>
              <PanelTitle
                title={selectedPaper.title}
                sub="Complete saved question paper"
              />

              <p><b>Subject:</b> {selectedPaper.subject}</p>
              <p><b>Academic level:</b> {selectedPaper.academic_level}</p>
              <p><b>Difficulty:</b> {selectedPaper.difficulty}</p>
              <p><b>Total Questions:</b> {selectedPaper.question_count}</p>
              <p><b>Total Marks:</b> {selectedPaper.total_marks}</p>

              <hr />

              <h3>Instructions</h3>
              {(selectedPaper.questions?.instructions || []).map((instruction, index) => (
                <p key={index}>{index + 1}. {instruction}</p>
              ))}

              <h3>Complete Question Paper</h3>
              {(selectedPaper.questions?.items || []).map((question, index) => (
                <article
                  className="panel"
                  key={index}
                  style={{ marginTop: '14px' }}
                >
                  <p><b>Q{index + 1}. {question.question}</b></p>
                  <p><small>{question.type} · {question.marks} marks</small></p>

                  {question.type === 'MCQ' && (
                    <ol type="A">
                      {question.options?.map((option, optionIndex) => (
                        <li key={optionIndex}>{option}</li>
                      ))}
                    </ol>
                  )}

                  <details>
                    <summary>View answer and explanation</summary>
                    <p><b>Answer:</b> {question.answer}</p>
                    <p><b>Explanation:</b> {question.explanation}</p>
                  </details>
                </article>
              ))}

              <button
                type="button"
                className="soft-button"
                onClick={() => setSelectedPaper(null)}
                style={{ marginTop: '16px' }}
              >
                Close details
              </button>
            </div>
          )}
        </section>
      )}
    </section>
  )
}

return <Overview role={role} tasks={tasks} />
}

  return <div className="dashboard-shell">
    <aside className={`sidebar ${mobileOpen?'open':''}`}><div className="side-brand"><Brand light/><button className="close-menu" onClick={()=>setMobileOpen(false)}><X/></button></div><div className="side-role"><span className="role-avatar">{role==='student'?'S':'T'}</span><span><b>{role==='student'?'Student workspace':'Teacher workspace'}</b><small>EDU NOVA PORTAL</small></span></div><div className="nav-caption">WORKSPACE</div><nav className="side-nav">{nav.map(n=><NavLink end={n.path==='/'+role} to={n.path} key={n.path} onClick={()=>setMobileOpen(false)}><Icon name={n.icon}/>{n.label}</NavLink>)}</nav><div className="side-bottom"><div className="help-card"><Sparkles size={18}/><b>Keep moving forward.</b><small>Small steps build lasting progress.</small></div><Link to="/" className="logout-link">← Back to website</Link></div></aside>
    <main className="dashboard-main"><header className="dash-topbar"><button className="menu-button" onClick={()=>setMobileOpen(true)}><Menu/></button><div className="breadcrumb">EDU NOVA <span>/</span> {role.toUpperCase()} <span>/</span> {current.label.toUpperCase()}</div>{isDemo && (
  <span className="eyebrow">DEMO MODE · SAMPLE DATA</span>
)}<div className="top-user"><span className="online-dot"/><span>{userName}</span><span className="user-avatar">
  {userName.charAt(0).toUpperCase()}
</span></div></header><div className="dash-content"><div className="page-heading"><div><span className="eyebrow">{role==='student'?'YOUR LEARNING SPACE':'YOUR TEACHING SPACE'}</span><h1>
  {page === 'overview'
    ? `Good to see you, ${userName}.`
    : current.label}
</h1><p>{page==='overview'?'A clear view of what matters today.':'Tools designed to make learning and teaching more effective.'}</p></div><div className="date-pill"><Clock3 size={15}/> {new Date().toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'})}</div></div>{renderContent()}</div></main>
  </div>
}

function UsersIcon(){return <Icon name="Users" size={19}/>}

function PanelTitle({title,sub}){return <div className="panel-title"><div><h2>{title}</h2><p>{sub}</p></div><span className="panel-spark"><Sparkles size={18}/></span></div>}
function Metric({label,value,change}){return <div className="metric-card"><small>{label}</small><strong>{value}</strong><span>{change}</span></div>}

function Overview({ role, tasks = [] }) {
  const isStudent = role === 'student'

  return (
    <div className="overview-grid">
      <section className="welcome-card">
        <div>
          <span className="eyebrow light">
            {isStudent ? 'YOUR LEARNING JOURNEY' : 'YOUR TEACHING JOURNEY'}
          </span>
          <h2>{isStudent ? 'Make today count.' : 'Inspire the next step.'}</h2>
          <p>
            {isStudent
              ? 'Your goals are built one focused session at a time. Choose a tool and keep moving.'
              : 'Create meaningful assessments and help learners understand their progress.'}
          </p>
          <Link
            to={isStudent ? '/student/focus' : '/teacher/papers'}
            className="welcome-action"
          >
            {isStudent ? 'Start a focus session' : 'Create a question paper'}
            <ArrowRight size={16} />
          </Link>
        </div>
        <div className="welcome-orb">
          <GraduationCap size={52} />
        </div>
      </section>

      <div className="metric-grid">
        <Metric
          label={isStudent ? 'Focus time this week' : 'Papers created'}
          value={isStudent ? '0 min' : '0'}
          change="No activity recorded yet"
        />
        <Metric
          label={isStudent ? 'Tasks completed' : 'Submissions to review'}
          value="0"
          change="No activity recorded yet"
        />
        <Metric
          label={isStudent ? 'Practice accuracy' : 'Active assignments'}
          value={isStudent ? '0%' : '0'}
          change="No activity recorded yet"
        />
      </div>

      <section className="panel overview-panel">
        <PanelTitle
          title={isStudent ? 'Your next steps' : 'Teaching tools'}
          sub={isStudent
            ? 'A few ways to make progress today.'
            : 'Quick access to your core workspace.'}
        />
        <div className="quick-grid">
          {(isStudent
            ? [
                ['Bot', 'Ask your AI tutor', '/student/assistant'],
                ['Brain', 'Practise a topic', '/student/quiz'],
                ['ListTodo', 'Review your tasks', '/student/tasks']
              ]
            : [
                ['FileText', 'Create a paper', '/teacher/papers'],
                ['ScanText', 'Check answers', '/teacher/checker'],
                ['ClipboardList', 'Manage assignments', '/teacher/assignments']
              ]
          ).map(([ic, t, p]) => (
            <Link to={p} className="quick-item" key={p}>
              <Icon name={ic} />
              <span>{t}</span>
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </div>
      </section>

      <section className="panel overview-panel">
        <PanelTitle
          title="Your progress"
          sub="Your activity will appear here as you use EDU NOVA."
        />
        <div className="progress-track">
          <span style={{ width: '0%' }} />
        </div>
        <div className="progress-foot">
          <span>Weekly momentum</span>
          <b>0%</b>
        </div>
        <p className="muted small">
          Start using your workspace to build your progress history.
        </p>
      </section>
    </div>
  )
}

export default function App(){
  return <Routes>
    <Route path="/" element={<Landing/>}/>
    <Route path="/choose-role" element={<RoleChoice/>}/>
    <Route path="/auth/student" element={<AuthPage role="student"/>}/>
    <Route path="/auth/teacher" element={<AuthPage role="teacher"/>}/>
    <Route path="/student/*" element={<DashboardLayout role="student"/>}/>
    <Route path="/teacher/*" element={<DashboardLayout role="teacher"/>}/>
    <Route path="*" element={<Landing/>}/>
  </Routes>
}