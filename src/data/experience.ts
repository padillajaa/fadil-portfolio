// Experience, leadership, and community engagement data
// TODO: Owner to confirm exact start/end periods for HMPS MASIF, MBKM, and BOXRUN before publication

export interface ExperienceEntry {
  id: string;
  title: string;
  organization: string;
  type: 'leadership' | 'community' | 'internship' | 'initiative';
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
    period: null, // TODO: Owner to confirm exact start/end dates
    location: 'Universitas PGRI Madiun',
    draftDescription:
      'Leads and coordinates the Information Systems student association, aligns division activities, supports event planning, and helps connect organizational needs with digital-system development.',
    highlights: [
      'Leads and coordinates the Information Systems student association.',
      'Aligns division activities and supports event planning.',
      'Connects organizational needs with digital-system development.',
    ],
    status: 'draft',
  },
  {
    id: 'traditional-games-festival',
    title: 'MASIF Chairperson & Session Facilitator',
    organization: 'Festival Permainan Tradisional (HMPS MASIF / UNIPMA)',
    type: 'community',
    period: '14–15 October 2026',
    location: 'Pangongangan, Madiun City',
    draftDescription:
      'Community-engagement initiative introducing traditional games and their cultural values to local children and residents. Led practical game sessions alongside fellow students and was quoted in official UNIPMA coverage.',
    highlights: [
      'Led practical traditional game sessions with local children and residents.',
      'Represented HMPS MASIF as Chairperson in community-service outreach.',
    ],
    status: 'confirmed',
  },
  {
    id: 'mbkm-pandawa',
    title: 'MBKM Mandiri Participant',
    organization: 'Pandawa Digital Media / Lesgow Madiun',
    type: 'internship',
    period: null, // TODO: Owner to confirm exact period
    location: 'Madiun',
    draftDescription:
      'Contributed to digital media activities related to local businesses and events, including media review/barter-content collaboration and video editing. Started in the System team and later contributed to the Content team.',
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
      'An early-stage student entrepreneurship initiative combining boxing and running into a sports-oriented concept. Passed the first internal review stage.',
    highlights: [
      'Student entrepreneurship initiative combining boxing and running.',
      'Early-stage concept development.',
      'Passed initial internal review stage.', // TODO: confirm latest status
    ],
    status: 'draft',
  },
];
