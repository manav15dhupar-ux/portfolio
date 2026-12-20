// Exact orbit rings per final polish specification
export const orbitRings = [
  {
    id: 'ml',
    label: 'ML',
    ringClass: 'orbit-ring-inner',
    chipClass: 'orbit-chip-inner',
    borderColor: 'var(--soft)',
    dotColor: 'var(--soft)',
    diameter: 210, // px inside the 640x640 logical square
    angleOffset: -90,
    items: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'OpenRouter'],
  },
  {
    id: 'mlops',
    label: 'MLOps',
    ringClass: 'orbit-ring-middle',
    chipClass: 'orbit-chip-middle',
    borderColor: 'var(--accent)',
    dotColor: 'var(--accent)',
    diameter: 382,
    angleOffset: -67.5, // staggered relative to inner and outer rings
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
    diameter: 552,
    angleOffset: -45, // staggered relative to middle ring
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
