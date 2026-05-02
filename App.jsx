// App.jsx
// Root component — manages:
//   1. darkMode state (conditional class rendering on <html>)
//   2. currentPage state (state-based routing — no React Router needed)
//   3. Renders MainLayout + active page

import { useState, useEffect } from 'react'
import MainLayout from './layouts/MainLayout.jsx'
import Home       from './pages/Home.jsx'
import About      from './pages/About.jsx'
import Education  from './pages/Education.jsx'
import Projects   from './pages/Projects.jsx'
import Contact    from './pages/Contact.jsx'

const PAGES = { home: Home, about: About, education: Education, projects: Projects, contact: Contact }

const App = () => {
  // ---- State ----
  const [currentPage, setCurrentPage] = useState('home')
  const [darkMode, setDarkMode]       = useState(false)

  // ---- Dark mode: update <html> data-theme attribute ----
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  // ---- Navigation: scroll to top on page change ----
  const navigate = (page) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // ---- Render active page ----
  const PageComponent = PAGES[currentPage] || Home

  return (
    <MainLayout
      currentPage={currentPage}
      onNavigate={navigate}
      darkMode={darkMode}
      onToggleDark={() => setDarkMode(prev => !prev)}
    >
      <PageComponent onNavigate={navigate} />
    </MainLayout>
  )
}

export default App
