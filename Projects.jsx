// pages/Projects.jsx
// Features: dynamic project list (add/remove), project detail modal, state arrays

import { useState } from 'react'
import Card from '../components/Card.jsx'
import Button from '../components/Button.jsx'
import Alert from '../components/Alert.jsx'
import projectsData from '../data/projects.js'

const EMPTY_FORM = { emoji: '💡', title: '', description: '', tags: '', tagColors: [] }

const Projects = () => {
  const [projects, setProjects]     = useState(projectsData)
  const [selected, setSelected]     = useState(null)   // project for modal
  const [showAddForm, setShowAddForm] = useState(false)
  const [form, setForm]             = useState(EMPTY_FORM)
  const [formError, setFormError]   = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  // Remove project from state array
  const removeProject = (id) => {
    setProjects(prev => prev.filter(p => p.id !== id))
    setSuccessMsg('🗑️ Project removed.')
  }

  // Add new project to state array
  const addProject = () => {
    if (!form.title.trim())       return setFormError('Title is required.')
    if (!form.description.trim()) return setFormError('Description is required.')
    setFormError('')

    const newProject = {
      id: Date.now(),
      emoji: form.emoji || '💡',
      title: form.title.trim(),
      description: form.description.trim(),
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
      tagColors: ['bg-secondary'],
      details: 'Added manually.',
      outcome: '',
    }
    setProjects(prev => [...prev, newProject])
    setForm(EMPTY_FORM)
    setShowAddForm(false)
    setSuccessMsg('✅ Project added successfully!')
  }

  return (
    <div className="container py-5">

      <div className="d-flex flex-wrap justify-content-between align-items-center mb-2">
        <h2 className="section-title mb-0 animate-fade-up">Projects</h2>
        <Button
          variant="primary"
          size="sm"
          onClick={() => setShowAddForm(prev => !prev)}
        >
          {showAddForm ? '✕ Cancel' : '＋ Add Project'}
        </Button>
      </div>

      {/* Alerts */}
      {successMsg && <Alert type="success" message={successMsg} onClose={() => setSuccessMsg('')} />}
      {formError  && <Alert type="danger"  message={formError}  onClose={() => setFormError('')} />}

      {/* Add Project Form (conditional rendering) */}
      {showAddForm && (
        <div className="card border-0 shadow p-4 mb-4 animate-fade-up">
          <h5 className="fw-bold mb-3">Add New Project</h5>
          <div className="row g-3">
            <div className="col-sm-1">
              <label className="form-label">Emoji</label>
              <input className="form-control" value={form.emoji}
                onChange={e => setForm(prev => ({ ...prev, emoji: e.target.value }))} />
            </div>
            <div className="col-sm-11 col-md-5">
              <label className="form-label">Title <span className="text-danger">*</span></label>
              <input className="form-control" placeholder="Project title"
                value={form.title}
                onChange={e => setForm(prev => ({ ...prev, title: e.target.value }))} />
            </div>
            <div className="col-md-6">
              <label className="form-label">Tags <small className="text-muted">(comma-separated)</small></label>
              <input className="form-control" placeholder="React, Node, MySQL"
                value={form.tags}
                onChange={e => setForm(prev => ({ ...prev, tags: e.target.value }))} />
            </div>
            <div className="col-12">
              <label className="form-label">Description <span className="text-danger">*</span></label>
              <textarea className="form-control" rows="2" placeholder="Brief description..."
                value={form.description}
                onChange={e => setForm(prev => ({ ...prev, description: e.target.value }))} />
            </div>
            <div className="col-12 d-flex gap-2">
              <Button variant="primary" onClick={addProject}>Save Project</Button>
              <Button variant="outline-secondary" onClick={() => { setShowAddForm(false); setForm(EMPTY_FORM); setFormError('') }}>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Project Cards Grid */}
      {projects.length === 0 ? (
        <div className="text-center py-5" style={{ color: 'var(--text-muted)' }}>
          <div style={{ fontSize: '3rem' }}>📭</div>
          <p className="mt-2">No projects yet. Add one above!</p>
        </div>
      ) : (
        <div className="row g-4">
          {projects.map((project, i) => (
            <div className={`col-md-6 col-lg-4 animate-fade-up delay-${(i % 4) + 1}`} key={project.id}>
              <Card
                project={project}
                onView={setSelected}
                onRemove={removeProject}
              />
            </div>
          ))}

          {/* Placeholder */}
          <div className="col-md-6 col-lg-4 animate-fade-up delay-4">
            <div className="card border-0 h-100"
              style={{ border: '2px dashed var(--border) !important', background: 'transparent', boxShadow: 'none' }}>
              <div className="card-body d-flex flex-column align-items-center justify-content-center text-center p-4">
                <div style={{ fontSize: '2rem', color: 'var(--accent)' }}>➕</div>
                <h5 className="card-title mt-2" style={{ color: 'var(--text-muted)' }}>More Coming Soon</h5>
                <Button variant="outline-primary" size="sm" className="mt-2"
                  onClick={() => setShowAddForm(true)}>
                  Add Project
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===== PROJECT DETAIL MODAL ===== */}
      {selected && (
        <div
          className="modal fade show"
          style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}
          onClick={e => e.target === e.currentTarget && setSelected(null)}
        >
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title">{selected.emoji} {selected.title}</h5>
                <button className="btn-close" onClick={() => setSelected(null)} aria-label="Close" />
              </div>

              <div className="modal-body">
                <div className="row g-4">
                  <div className="col-md-6">
                    <h6 className="fw-bold mb-2" style={{ color: 'var(--accent)' }}>📌 Overview</h6>
                    <p style={{ color: 'var(--text-main)' }}>{selected.description}</p>
                    {selected.details && (
                      <>
                        <h6 className="fw-bold mt-3 mb-2" style={{ color: 'var(--accent)' }}>🎯 Details</h6>
                        <p style={{ color: 'var(--text-muted)' }}>{selected.details}</p>
                      </>
                    )}
                  </div>
                  <div className="col-md-6">
                    <h6 className="fw-bold mb-2" style={{ color: 'var(--accent)' }}>🛠️ Tech Stack</h6>
                    <div className="mb-3">
                      {selected.tags.map((tag, i) => (
                        <span key={tag} className={`badge ${selected.tagColors[i] || 'bg-secondary'} me-1 mb-1`}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    {selected.outcome && (
                      <div className="alert alert-success py-2 small">{selected.outcome}</div>
                    )}
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <Button variant="outline-secondary" onClick={() => setSelected(null)}>Close</Button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default Projects
