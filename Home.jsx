// pages/Home.jsx
// Features: Carousel, Alert (dismissible), Show/Hide section, stat cards, dynamic greeting

import { useState, useEffect } from 'react'
import Alert from '../components/Alert.jsx'
import Button from '../components/Button.jsx'

const STATS = [
  { number: '2+',   label: 'Projects' },
  { number: '5.00', label: 'HSC GPA' },
  { number: '3+',   label: 'Technologies' },
  { number: 'NSU',  label: 'University' },
]

const CAROUSEL_SLIDES = [
  {
    bg: 'linear-gradient(135deg,#0f172a 0%,#1e3a5f 100%)',
    sub: '👋 Welcome',
    title: "Hello, I'm Jayanta Dey",
    desc: 'CSE Student | IT Audit | Data Management | Laravel Developer',
    btn: null,
  },
  {
    bg: 'linear-gradient(135deg,#0e7490 0%,#0f172a 100%)',
    sub: '🚀 Skills',
    title: 'What I Work With',
    desc: 'Laravel · MySQL · Excel · Python · Machine Learning',
    btn: null,
  },
  {
    bg: 'linear-gradient(135deg,#1e293b 0%,#0e7490 100%)',
    sub: '📬 Get In Touch',
    title: "Let's Work Together",
    desc: 'Open to internships, collaborations, and freelance projects.',
    btn: null,
  },
]

const Home = ({ onNavigate }) => {
  const [alertMsg, setAlertMsg]       = useState('🚀 Welcome to my portfolio — currently available for internships!')
  const [showStats, setShowStats]     = useState(true)
  const [activeSlide, setActiveSlide] = useState(0)
  const [greeting, setGreeting]       = useState('')

  // Dynamic greeting based on time
  useEffect(() => {
    const hour = new Date().getHours()
    if (hour < 12)      setGreeting('Good morning')
    else if (hour < 18) setGreeting('Good afternoon')
    else                setGreeting('Good evening')
  }, [])

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % CAROUSEL_SLIDES.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  const slide = CAROUSEL_SLIDES[activeSlide]

  return (
    <div>

      {/* ===== CAROUSEL ===== */}
      <div
        style={{
          background: slide.bg,
          minHeight: '340px',
          display: 'flex',
          alignItems: 'center',
          transition: 'background 0.6s ease',
          position: 'relative',
        }}
      >
        <div className="container py-5 text-white">
          <p style={{ color: '#a5f3fc', marginBottom: '8px', fontWeight: 600 }}>{slide.sub}</p>
          <h2 className="fw-bold" style={{ fontSize: 'clamp(1.6rem,4vw,2.8rem)', marginBottom: '12px' }}>
            {slide.title}
          </h2>
          <p style={{ opacity: 0.75, fontSize: 'clamp(0.95rem,2vw,1.1rem)', marginBottom: '24px' }}>
            {slide.desc}
          </p>
          <div className="d-flex flex-wrap gap-2">
            <Button variant="primary" size="lg" onClick={() => onNavigate('projects')}>
              View Projects
            </Button>
            <Button variant="outline-light" size="lg" onClick={() => onNavigate('about')}>
              About Me
            </Button>
          </div>
        </div>

        {/* Dots */}
        <div style={{ position: 'absolute', bottom: '16px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '8px' }}>
          {CAROUSEL_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveSlide(i)}
              style={{
                width: i === activeSlide ? '24px' : '10px',
                height: '10px',
                borderRadius: '5px',
                background: i === activeSlide ? '#06b6d4' : 'rgba(255,255,255,0.4)',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                padding: 0,
              }}
            />
          ))}
        </div>
      </div>

      {/* ===== MAIN CONTENT ===== */}
      <div className="container py-5">

        {/* Dynamic greeting alert */}
        {alertMsg && (
          <Alert
            type="info"
            message={`${greeting ? greeting + '! ' : ''}${alertMsg}`}
            onClose={() => setAlertMsg('')}
          />
        )}

        {/* Intro row */}
        <div className="row align-items-center mt-4 g-4">

          <div className="col-md-7 animate-fade-left">
            <h1 className="fw-bold" style={{ fontSize: 'clamp(1.8rem,4vw,3rem)', lineHeight: 1.2 }}>
              Hello, I'm{' '}
              <span style={{ color: 'var(--accent)' }}>Jayanta Dey</span>
            </h1>
            <p className="mt-3" style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.7 }}>
              CSE Student at North South University, passionate about{' '}
              <strong>IT Audit</strong>, <strong>Data Management</strong>, and{' '}
              <strong>Information Systems</strong>.
            </p>
            <div className="d-flex flex-wrap gap-2 mt-4">
              <Button variant="primary" size="lg" onClick={() => onNavigate('projects')}>
                View My Projects
              </Button>
              <Button variant="outline-primary" size="lg" onClick={() => onNavigate('contact')}>
                Contact Me
              </Button>
            </div>
          </div>

          <div className="col-md-5 animate-fade-right delay-2">
            <div
              className="card border-0 shadow-lg text-center p-4"
              style={{ background: 'linear-gradient(135deg,#0f172a,#0e7490)', color: '#fff', borderRadius: 'var(--radius)' }}
            >
              <div style={{ fontSize: '4rem' }}>👨‍💻</div>
              <p className="mt-3 mb-1 fw-semibold">Open to Opportunities</p>
              <span className="badge" style={{ background: 'var(--accent)' }}>
                ✅ Available for Internship
              </span>
            </div>
          </div>

        </div>

        {/* Stats toggle */}
        <div className="d-flex align-items-center gap-3 mt-5 mb-3">
          <h4 className="fw-bold mb-0" style={{ color: 'var(--text-main)' }}>Quick Stats</h4>
          <Button
            variant={showStats ? 'outline-primary' : 'primary'}
            size="sm"
            onClick={() => setShowStats(prev => !prev)}
          >
            {showStats ? 'Hide Stats' : 'Show Stats'}
          </Button>
        </div>

        {/* Conditional rendering of stats */}
        {showStats && (
          <div className="row g-3 animate-fade-up">
            {STATS.map((s, i) => (
              <div className="col-6 col-md-3" key={s.label}>
                <div className={`stat-card delay-${i + 1}`}>
                  <div className="stat-number">{s.number}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  )
}

export default Home
