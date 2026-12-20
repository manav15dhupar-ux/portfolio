// Strictly built from the 4 project tech stacks in src/data/projects.js
// plus NumPy, Pandas, Matplotlib, and Linux.
export const skillGroups = [
  {
    id: 'ml',
    title: 'ML',
    items: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'OpenRouter'],
  },
  {
    id: 'mlops',
    title: 'MLOps',
    items: [
      'FastAPI',
      'Streamlit',
      'Docker',
      'GitHub Actions',
      'Render',
      'Firebase',
      'Firestore',
      'Linux',
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    items: [
      'C++',
      'SQL',
      'JavaScript',
      'HTML',
      'Bootstrap',
      'Chrome Extension',
      'CSV',
      'JSON',
      'GitHub',
    ],
  },
];

// Flat list used by the SkillsMarquee section
export const marqueeSkills = skillGroups.flatMap((group) => group.items);
