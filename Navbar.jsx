// components/Navbar.jsx
// Props: currentPage (string), onNavigate (fn), darkMode (bool), onToggleDark (fn)

import { useEffect } from 'react'

const NAV_LINKS = [
  { id: 'home',      label: 'Home' },
  { id: 'about',     label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'projects',  label: 'Projects' },
  { id: 'contact',   label: 'Contact' },
]

const Navbar = ({ currentPage, onNavigate, darkMode, onToggleDark }) => {

  // Add scroll shadow
  useEffect(() => {
    const nav = document.getElementById('mainNav')
    const handler = () =>
      nav?.classList.toggle('scrolled', window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav className="navbar navbar-expand-lg navbar-dark" id="mainNav">
      <div className="container">

        {/* Brand */}
        <button
          className="navbar-brand border-0 bg-transparent p-0"
          onClick={() => onNavigate('home')}
          style={{ cursor: 'pointer' }}
        >
          Jayanta
        </button>

        {/* Mobile toggler */}
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
          aria-controls="navMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto gap-1 align-items-lg-center">

            {NAV_LINKS.map(({ id, label }) => (
              <li className="nav-item" key={id}>
                <button
                  className={`nav-link border-0 bg-transparent ${currentPage === id ? 'active-link' : ''}`}
                  onClick={() => onNavigate(id)}
                >
                  {label}
                </button>
              </li>
            ))}

            {/* Dark / Light toggle */}
            <li className="nav-item ms-2">
              <button className="theme-toggle" onClick={onToggleDark}>
                {darkMode ? '☀️ Light' : '🌙 Dark'}
              </button>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  )
}

export default Navbar
