// pages/Education.jsx

const EDUCATION = [
  { degree: 'B.Sc in CSE', sub: 'Computer Science & Engineering', institution: 'North South University', year: '2026', badge: 'bg-warning text-dark', result: 'Pending' },
  { degree: 'HSC',         sub: 'Higher Secondary Certificate',   institution: 'RU College',             year: '2016', badge: 'bg-success',          result: 'GPA 5.00' },
  { degree: 'SSC',         sub: 'Secondary School Certificate',   institution: 'RU School',              year: '2014', badge: 'bg-success',          result: 'GPA 5.00' },
]

const HIGHLIGHTS = [
  { icon: '🎓', title: 'Perfect GPA',  text: 'Achieved GPA 5.00 in both SSC and HSC examinations.' },
  { icon: '🖥️', title: 'CSE at NSU',  text: "Studying at one of Bangladesh's top private universities." },
  { icon: '🤖', title: 'ML Research', text: 'Applied machine learning for student mental health analysis.' },
]

const Education = () => (
  <div className="container py-5">

    <h2 className="section-title animate-fade-up">Education</h2>

    {/* Desktop Table */}
    <div className="d-none d-md-block animate-fade-up delay-1">
      <div className="card shadow border-0">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-dark">
              <tr>
                <th>Degree</th>
                <th>Institution</th>
                <th>Year</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              {EDUCATION.map(row => (
                <tr key={row.degree}>
                  <td>
                    <span className="fw-semibold">{row.degree}</span><br />
                    <small style={{ color: 'var(--text-muted)' }}>{row.sub}</small>
                  </td>
                  <td>{row.institution}</td>
                  <td>{row.year}</td>
                  <td><span className={`badge ${row.badge}`}>{row.result}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    {/* Mobile Cards */}
    <div className="d-md-none">
      {EDUCATION.map((row, i) => (
        <div className={`card border-0 shadow mb-3 animate-fade-up delay-${i + 1}`} key={row.degree}>
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-start">
              <div>
                <h5 className="card-title mb-1">{row.degree}</h5>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '4px' }}>
                  {row.institution}
                </p>
                <small style={{ color: 'var(--text-muted)' }}>📅 {row.year}</small>
              </div>
              <span className={`badge ${row.badge}`}>{row.result}</span>
            </div>
          </div>
        </div>
      ))}
    </div>

    {/* Highlights */}
    <h4 className="fw-bold mt-5 mb-4" style={{ color: 'var(--text-main)' }}>🏆 Academic Highlights</h4>
    <div className="row g-3">
      {HIGHLIGHTS.map((h, i) => (
        <div className={`col-sm-6 col-lg-4 animate-fade-up delay-${i + 1}`} key={h.title}>
          <div className="card border-0 shadow-sm h-100 p-3 text-center">
            <div style={{ fontSize: '2.2rem', marginBottom: '10px' }}>{h.icon}</div>
            <h6 className="fw-bold">{h.title}</h6>
            <p className="small" style={{ color: 'var(--text-muted)', marginBottom: 0 }}>{h.text}</p>
          </div>
        </div>
      ))}
    </div>

  </div>
)

export default Education
