// Experience and leadership data
// TODO: Owner to confirm exact dates/periods before publication
// All periods marked as null until confirmed

export interface ExperienceEntry {
  id: string;
  title: string;
  organization: string;
  type: 'leadership' | 'internship' | 'initiative';
  period: string | null; // null = TODO: owner confirmation required
  location?: string;
  draftDescription: string;
  highlights: string[];
  status: 'confirmed' | 'draft';
}

export const experience: ExperienceEntry[] = [
  {
    id: 'hmps-masif',
    title: 'General Chair (Ketua Umum)',
    organization: 'HMPS MASIF',
    type: 'leadership',
    period: null, // TODO: Owner to confirm exact period
    location: 'Universitas PGRI Madiun',
    draftDescription:
      'Leading and coordinating a student organization, aligning division activities, supporting event planning, and helping connect organizational needs with digital system development.',
    highlights: [
      'Leading and coordinating a student organization.',
      'Aligning division activities and supporting event planning.',
      'Connecting organizational needs with digital system development.',
    ],
    status: 'draft',
  },
  {
    id: 'mbkm-pandawa',
    title: 'MBKM Mandiri Participant',
    organization: 'Pandawa Digital Media / Lesgow Madiun',
    type: 'internship',
    period: null, // TODO: Owner to confirm exact period
    location: 'Madiun',
    draftDescription:
      'Contributed to digital media activities related to local businesses and events, including media review/barter-content activities and video editing. Started in the System team and later contributed to the Content team.',
    highlights: [
      'Contributed to digital media content for local businesses and events.',
      'Video editing and digital content work.',
      'Worked across System and Content teams.',
    ],
    status: 'draft',
  },
  {
    id: 'p2mw-boxrun',
    title: 'P2MW Participant',
    organization: 'BOXRUN',
    type: 'initiative',
    period: null, // TODO: Owner to confirm period and latest status
    draftDescription:
      'An entrepreneurial initiative combining boxing and running into a sports-oriented concept. Passed the first internal review stage.',
    highlights: [
      'Student entrepreneurship initiative combining boxing and running.',
      'Early-stage concept development.',
      'Passed initial internal review stage.', // TODO: confirm latest status
    ],
    status: 'draft',
  },
];
