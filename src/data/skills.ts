// Skills and capability groups
// Display as areas of interest and developing capabilities — not expert-level service claims
// Proficiency labels: 'Practiced' | 'Working knowledge' | 'Currently exploring'

export interface Skill {
  name: string;
  proficiency: 'Practiced' | 'Working knowledge' | 'Currently exploring';
  note?: string;
}

export interface CapabilityGroup {
  id: string;
  title: string;
  description: string;
  skills: Skill[];
}

export const capabilities: CapabilityGroup[] = [
  {
    id: 'business-system-analysis',
    title: 'Business & System Analysis',
    description:
      'Understanding business and user needs, structuring requirements, and designing system workflows.',
    skills: [
      { name: 'Business and user needs exploration', proficiency: 'Practiced' },
      { name: 'Requirement documentation', proficiency: 'Practiced' },
      { name: 'System workflow design', proficiency: 'Practiced' },
      { name: 'Use Case Diagram', proficiency: 'Practiced' },
      { name: 'Activity Diagram', proficiency: 'Practiced' },
      { name: 'SWOT Analysis', proficiency: 'Practiced' },
      { name: "Porter's Five Forces", proficiency: 'Practiced' },
      { name: 'Value Chain Analysis', proficiency: 'Practiced' },
    ],
  },
  {
    id: 'project-collaboration',
    title: 'Project & Collaboration',
    description:
      'Coordinating people and tasks, communicating across teams, and keeping projects moving forward.',
    skills: [
      { name: 'Team coordination', proficiency: 'Practiced' },
      { name: 'Work breakdown and task alignment', proficiency: 'Practiced' },
      { name: 'Cross-team communication', proficiency: 'Practiced' },
      { name: 'Organizational leadership', proficiency: 'Practiced' },
      { name: 'Project documentation', proficiency: 'Practiced' },
    ],
  },
  {
    id: 'digital-technology',
    title: 'Digital Technology',
    description:
      'Hands-on technical skills from academic projects, labs, and practical development work.',
    skills: [
      { name: 'Laravel & PHP', proficiency: 'Working knowledge' },
      { name: 'MariaDB / MySQL', proficiency: 'Working knowledge' },
      { name: 'Git & GitHub', proficiency: 'Working knowledge' },
      { name: 'WordPress configuration', proficiency: 'Working knowledge' },
      { name: 'Linux administration fundamentals', proficiency: 'Practiced' },
      { name: 'Security fundamentals (SSH, GPG, Suricata)', proficiency: 'Practiced' },
      { name: 'Video editing & digital content', proficiency: 'Working knowledge' },
    ],
  },
];

export const workingApproach = [
  { step: '01', label: 'Understand', description: 'Learn the context, the people, and the real problem.' },
  { step: '02', label: 'Structure', description: 'Organize information and define clear requirements.' },
  { step: '03', label: 'Design', description: 'Shape workflows, systems, and solutions with intention.' },
  { step: '04', label: 'Collaborate', description: 'Work with others to build and refine together.' },
  { step: '05', label: 'Improve', description: 'Reflect, iterate, and keep raising the quality.' },
] as const;
