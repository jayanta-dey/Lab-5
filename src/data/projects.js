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
      'Prepares student survey data and compares several scikit-learn models.',
    outcome: 'Senior design project on early screening. It does not give a medical diagnosis.',
  },
  {
    id: 2,
    emoji: '📚',
    title: 'Learning Management System',
    description:
      'Laravel and MySQL base for a learning platform, with sign-in and user roles.',
    tags: ['Laravel', 'MySQL', 'PHP'],
    tagColors: ['bg-danger', 'bg-info', 'bg-dark'],
    details:
      'Sign-in, profile pages, and separate dashboards for admin and instructor.',
    outcome: 'Working base for sign-in and dashboards. Course features are not built yet.',
  },
]

export default projectsData
