const projectsData = [
  {
    id: 1,
    emoji: '🧠',
    title: 'AI-Based Mental Health Prediction',
    description:
      'Machine learning system for analyzing student mental health indicators and predicting intervention needs.',
    tags: ['Python', 'ML', 'Pandas'],
    tagColors: ['bg-primary', 'bg-secondary', 'bg-dark'],
    details:
      'Applies Random Forest & SVM classifiers on student survey data. Achieves ~85% prediction accuracy.',
    outcome: 'Predicted mental health risk with high accuracy using student survey data.',
  },
  {
    id: 2,
    emoji: '📚',
    title: 'Learning Management System',
    description:
      'Full-stack Laravel & MySQL based LMS for managing courses, students, and assignments.',
    tags: ['Laravel', 'MySQL', 'PHP'],
    tagColors: ['bg-danger', 'bg-info', 'bg-dark'],
    details:
      'Role-based access control (Admin, Teacher, Student) with full CRUD operations and responsive Bootstrap UI.',
    outcome: 'Deployed a working LMS handling multiple user roles.',
  },
]

export default projectsData
