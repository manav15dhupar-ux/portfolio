// Exact orbit rings per final polish specification
export const orbitRings = [
  {
    id: 'ml',
    label: 'ML',
    ringClass: 'orbit-ring-inner',
    chipClass: 'orbit-chip-inner',
    borderColor: 'var(--soft)',
    dotColor: 'var(--soft)',
    diameter: 192, // px inside the 520x520 logical square
    items: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'OpenRouter'],
  },
  {
    id: 'mlops',
    label: 'MLOps',
    ringClass: 'orbit-ring-middle',
    chipClass: 'orbit-chip-middle',
    borderColor: 'var(--accent)',
    dotColor: 'var(--accent)',
    diameter: 312,
    items: [
      'Docker',
      'FastAPI',
      'Streamlit',
      'GitHub Actions',
      'Render',
      'Firebase',
      'Firestore',
      'Linux',
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    ringClass: 'orbit-ring-outer',
    chipClass: 'orbit-chip-outer',
    borderColor: 'rgba(52, 69, 76, 0.4)',
    dotColor: 'rgba(52, 69, 76, 0.45)',
    diameter: 428,
    items: ['SQL', 'C++', 'JavaScript', 'HTML', 'Bootstrap', 'Git', 'JSON', 'CSV'],
  },
];

// Flat reference export used by accessibility list & data consumers
export const skillGroups = orbitRings.map(({ id, label, items }) => ({
  id,
  title: label,
  items,
}));

export const marqueeSkills = skillGroups.flatMap((group) => group.items);
