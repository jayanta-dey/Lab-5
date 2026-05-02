// pages/About.jsx
// Features: profile card, skill badges (add/remove), modal, conditional rendering

import { useState } from 'react'
import Button from '../components/Button.jsx'
import Alert from '../components/Alert.jsx'

const DEFAULT_SKILLS = ['Laravel', 'MySQL', 'Excel', 'Python', 'Machine Learning', 'IT Audit', 'Data Management']

const SKILL_PROGRESS = {
  Laravel: 80, MySQL: 85, Excel: 90, Python: 65,
  'Machine Learning': 60, 'IT Audit': 75, 'Data Management': 78,
}

const About = () => {
  const [skills, setSkills]           = useState(DEFAULT_SKILLS)
  const [newSkill, setNewSkill]       = useState('')
  const [showModal, setShowModal]     = useState(false)
  const [showFullBio, setShowFullBio] = useState(false)
  const [alert, setAlert]             = useState('')

  // Add skill
  const addSkill = () => {
    const trimmed = newSkill.trim()
    if (!trimmed)                    return setAlert('⚠️ Please enter a skill name.')
    if (skills.includes(trimmed))    return setAlert('⚠️ This skill already exists.')
    setSkills(prev => [...prev, trimmed])
    setNewSkill('')
    setAlert('')
  }

  // Remove skill
  const removeSkill = (skill) => {
    setSkills(prev => prev.filter(s => s !== skill))
  }

  return (
    <div className="container py-5">

      {/* Alert */}
      {alert && <Alert type="warning" message={alert} onClose={() => setAlert('')} />}

      <h2 className="section-title animate-fade-up">About Me</h2>

      {/* Profile Card */}
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="card shadow-lg border-0 p-4 animate-fade-up delay-1">
            <div className="row align-items-center g-4">

              {/* Image */}
              <div className="col-md-4 text-center animate-fade-left delay-2">
                <img
                  src="https://via.placeholder.com/300"
                  className="profile-img"
                  alt="Jayanta Dey"
                />
                <div className="mt-3">
                  <span className="badge bg-primary me-1">CSE Student</span>
                  <span className="badge bg-success">Laravel Dev</span>
                </div>
              </div>

              {/* Info */}
              <div className="col-md-8 animate-fade-right delay-2">
                <h2 className="fw-bold mb-1">Jayanta Dey</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }} className="mb-3">
                  📍 North South University &nbsp;|&nbsp; 🎓 B.Sc in CSE
                </p>

                <p style={{ lineHeight: 1.8 }}>
                  I am a Computer Science and Engineering student at North South University,
                  passionate about <strong>IT Audit</strong>, <strong>Data Management</strong>,
                  and <strong>Information Systems</strong>.
                </p>

                {/* Show/Hide full bio */}
                {showFullBio && (
                  <p className="mt-2 animate-fade-up" style={{ lineHeight: 1.8, color: 'var(--text-muted)' }}>
                    I have hands-on experience with Laravel, MySQL, and Excel. I enjoy building
                    data-driven web applications and applying machine learning to real-world problems.
                    I am currently looking for internship opportunities in IT Audit and Data Management.
                  </p>
                )}

                <Button
                  variant="outline-primary"
                  size="sm"
                  className="mt-2 mb-3"
                  onClick={() => setShowFullBio(prev => !prev)}
                >
                  {showFullBio ? 'Show Less ▲' : 'Read More ▼'}
                </Button>

                <div className="d-flex flex-wrap gap-2">
                  <Button variant="primary" onClick={() => setShowModal(true)}>
                    View Details
                  </Button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Skills Section — Add/Remove */}
      <div className="mt-5 animate-fade-up delay-2">
        <h4 className="fw-bold mb-3" style={{ color: 'var(--text-main)' }}>🛠️ Skills</h4>

        <div className="d-flex flex-wrap gap-2 mb-4">
          {skills.map(skill => (
            <span
              key={skill}
              className="skill-badge"
              style={{ cursor: 'pointer', userSelect: 'none' }}
            >
              {skill}
              <button
                onClick={() => removeSkill(skill)}
                style={{
                  marginLeft: '8px',
                  background: 'none',
                  border: 'none',
                  color: 'inherit',
                  cursor: 'pointer',
                  fontSize: '0.7rem',
                  padding: 0,
                  opacity: 0.6,
                }}
                title={`Remove ${skill}`}
              >
                ✕
              </button>
            </span>
          ))}
        </div>

        {/* Add skill input */}
        <div className="d-flex gap-2" style={{ maxWidth: '400px' }}>
          <input
            type="text"
            className="form-control"
            placeholder="Add a new skill..."
            value={newSkill}
            onChange={e => setNewSkill(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addSkill()}
          />
          <Button variant="primary" onClick={addSkill}>Add</Button>
        </div>
      </div>

      {/* Interests Cards */}
      <div className="row g-4 mt-2">
        {[
          { icon: '🔍', title: 'IT Audit',         text: 'Ensuring systems and data integrity through systematic auditing processes.' },
          { icon: '🗄️', title: 'Data Management',  text: 'Organizing and maintaining databases using MySQL and Excel for analysis.' },
          { icon: '🌐', title: 'Web Development',  text: 'Building full-stack web applications with Laravel framework and MySQL.' },
        ].map((item, i) => (
          <div className={`col-md-4 animate-fade-up delay-${i + 2}`} key={item.title}>
            <div className="card border-0 shadow h-100 text-center p-4">
              <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>{item.icon}</div>
              <h5 className="card-title">{item.title}</h5>
              <p className="card-text small">{item.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ===== MODAL ===== */}
      {showModal && (
        <div
          className="modal fade show"
          style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}
          onClick={e => e.target === e.currentTarget && setShowModal(false)}
        >
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title">👤 About Jayanta Dey — Full Details</h5>
                <button className="btn-close" onClick={() => setShowModal(false)} aria-label="Close" />
              </div>

              <div className="modal-body">
                <div className="row g-4">

                  <div className="col-md-6">
                    <h6 className="fw-bold mb-3" style={{ color: 'var(--accent)' }}>📋 Personal Info</h6>
                    <table className="table table-borderless table-sm">
                      <tbody>
                        {[
                          ['Full Name',            'Jayanta Dey'],
                          ['University',           'North South University'],
                          ['Degree',               'B.Sc in CSE'],
                          ['Expected Graduation',  '2026'],
                        ].map(([key, val]) => (
                          <tr key={key}>
                            <td className="fw-semibold">{key}</td>
                            <td>{val}</td>
                          </tr>
                        ))}
                        <tr>
                          <td className="fw-semibold">Status</td>
                          <td><span className="badge bg-success">Open to Work</span></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="col-md-6">
                    <h6 className="fw-bold mb-3" style={{ color: 'var(--accent)' }}>🛠️ Skill Levels</h6>
                    {skills.filter(s => SKILL_PROGRESS[s]).map(skill => (
                      <div className="mb-2" key={skill}>
                        <small className="fw-semibold">{skill}</small>
                        <div className="progress" style={{ height: '8px', borderRadius: '8px' }}>
                          <div
                            className="progress-bar"
                            style={{ width: `${SKILL_PROGRESS[skill]}%`, background: 'var(--accent)' }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              </div>

              <div className="modal-footer">
                <Button variant="outline-secondary" onClick={() => setShowModal(false)}>Close</Button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default About
