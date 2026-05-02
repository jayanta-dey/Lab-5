// components/Card.jsx
// Reusable project card — receives project object + onView + onRemove via props

import Button from './Button.jsx'

const Card = ({ project, onView, onRemove }) => {
  return (
    <div className="card border-0 shadow h-100">
      <div className="card-body d-flex flex-column p-4">

        <div className="fs-2 mb-3">{project.emoji}</div>

        <h5 className="card-title">{project.title}</h5>
        <p className="card-text flex-grow-1">{project.description}</p>

        {/* Tech badges */}
        <div className="mb-3 mt-2">
          {project.tags.map((tag, i) => (
            <span
              key={tag}
              className={`badge ${project.tagColors[i] || 'bg-secondary'} me-1`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        <div className="d-flex gap-2 mt-auto">
          <Button
            variant="primary"
            size="sm"
            className="flex-grow-1"
            onClick={() => onView(project)}
          >
            View Details
          </Button>

          {onRemove && (
            <Button
              variant="outline-danger"
              size="sm"
              onClick={() => onRemove(project.id)}
            >
              ✕
            </Button>
          )}
        </div>

      </div>
    </div>
  )
}

export default Card
