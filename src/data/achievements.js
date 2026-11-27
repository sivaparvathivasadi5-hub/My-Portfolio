// Replace placeholders with verified details. Add another record to an organization's
// items array whenever you need to list more certificates or experiences.
export const achievements = [
  {
    organization: 'Fynitu Innovation',
    organizationUrl: 'OFFICIAL_WEBSITE_OR_PROFILE_URL',
    items: [
      {
        id: 'fynitu-innovation-1',
        title: 'Fynitu Innovation Certificate',
        description: 'Certificate provided by Fynitu Innovation.',
        period: '',
        certificate: { type: 'pdf', url: '/certificates/fynity.pdf' },
      },
    ],
  },
  {
    organization: 'Infosys',
    organizationUrl: 'OFFICIAL_WEBSITE_OR_PROFILE_URL',
    items: [
      {
        id: 'infosys-nodejs',
        title: 'Server-side Programming with Node.js for Beginners',
        description: 'Course completion certificate from Infosys Springboard.',
        period: 'November 20, 2026',
        certificate: { type: 'image', url: '/certificates/infosys-nodejs.png' },
      },
      {
        id: 'infosys-mongodb',
        title: 'Learning MongoDB',
        description: 'Course completion certificate from Infosys Springboard.',
        period: 'November 21, 2026',
        certificate: { type: 'image', url: '/certificates/infosys-mongodb.png' },
      },
    ],
  },
];
