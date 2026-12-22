// layouts/MainLayout.jsx
// Wraps every page with Navbar + Footer
// Props: currentPage, onNavigate, darkMode, onToggleDark, children

import Navbar from '../components/Navbar.jsx'

const MainLayout = ({ currentPage, onNavigate, darkMode, onToggleDark, children }) => {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      <Navbar
        currentPage={currentPage}
        onNavigate={onNavigate}
        darkMode={darkMode}
        onToggleDark={onToggleDark}
      />

      <main style={{ flex: 1 }}>
        {children}
      </main>

      <footer className="text-center" style={{ background: 'var(--primary)', color: 'rgba(255,255,255,0.7)', padding: '20px 0', fontSize: '0.88rem' }}>
        <div className="container">
          © {new Date().getFullYear()} Jayanta Dey
        </div>
      </footer>

    </div>
  )
}

export default MainLayout
