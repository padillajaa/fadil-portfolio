// Profile data
// TODO: Owner to confirm display name preference, bio wording, and contact details before publication

export const profile = {
  displayName: 'Fadil Fradika',
  fullName: 'Fadillah Fradika Putra', // used only in SEO/meta
  education: 'Information Systems, Universitas PGRI Madiun',
  entryYear: 2024,

  // Hero
  eyebrow: 'INFORMATION SYSTEMS · BUSINESS × SYSTEMS × TECHNOLOGY',
  headline: 'I connect business needs, people, and technology to shape thoughtful digital systems.',
  identityTagline: 'Business × Systems × Technology',
  supportingStatement:
    "I'm an Information Systems student interested in understanding how people work, translating needs into structured requirements, and collaborating to shape practical digital solutions.",

  // CTAs
  primaryCta: { label: 'Explore selected work', href: '/work/' },
  secondaryCta: { label: 'More about me', href: '/about/' },

  // About copy (draft — owner to review before publication)
  about:
    "I'm an Information Systems student at Universitas PGRI Madiun with an interest in the space between business and technology. I enjoy understanding problems, organizing ideas, and translating user or organizational needs into clear system requirements and workflows. Through academic projects, student organization leadership, internship experience, and technical labs, I'm developing a practical perspective on how digital solutions are planned, designed, and improved.",

  // Unconfirmed contact details stay null and are omitted from public output.
  contact: {
    email: null, // TODO: add public email
    linkedin: null, // TODO: add LinkedIn URL
    github: 'https://github.com/padillajaa',
  },
} as const;
