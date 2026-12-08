// All website content lives here. Edit this file to update the site;
// the components only handle layout.

export const profile = {
  name: 'Nik Muhammad Lutfi',
  shortName: 'lutfi',
  title: 'Web & Backend Developer',
  location: 'Malaysia',
  openToWork: true,
  tagline: 'Web & Backend Developer building hospital integrations and payment systems.',
  summary:
    '2+ years with Laravel and Spring Boot. Now at Curamed, building HL7 v2 and real-time nurse-call integrations for public hospitals.',

  // Put your photo in /public (e.g. public/photo.jpg) and set photo: 'photo.jpg'.
  photo: '',
  // Put your CV in /public (e.g. public/cv.pdf) and set cv: 'cv.pdf'.
  cv: '',

  contact: {
    email: 'lutfimatzin51@gmail.com',
    linkedin: '', // e.g. 'https://www.linkedin.com/in/your-name'
    github: '', // e.g. 'https://github.com/your-username'
  },

  glance: {
    now: { role: 'Software Developer', where: 'Curamed Technologies · Healthcare' },
    since: '2024',
    payments: { title: 'FPX · Fiuu', detail: 'Signed callbacks, QR tickets' },
  },

  stack: ['Java', 'Spring Boot', 'JHipster', 'PHP', 'Laravel', 'Vue.js', 'Inertia.js', 'MySQL', 'HL7 v2 / MLLP', 'WebSocket', 'AWS', 'Docker'],

  jobs: [
    {
      dates: 'Jan 2026 – Present',
      role: 'Software Developer (Healthcare Integration)',
      company: 'Curamed Technologies Sdn. Bhd.',
      team: 'Nurse-call system migration from .NET to Java',
      points: [
        'Built a HIS/EMR bridge (HL7 v2 over MLLP plus a secured REST API) for admissions, transfers and discharges',
        'Built a Dnake nurse-call bridge that syncs real-time call events over WebSocket',
        'Designed the hallway LCD display: call priority rules and cross-ward Code Blue alerts',
        'Built clinical features: task reports, staffing alerts and PDPA patient data masking',
        'Re-modelled the legacy .NET database in JPA/Hibernate with Liquibase, multi-tenant',
      ],
      stack: ['Java', 'Spring Boot', 'JHipster', 'Vue.js', 'MySQL', 'HL7 v2'],
    },
    {
      dates: 'Oct 2025 – Jan 2026',
      role: 'Web Developer & Digital Marketing Executive',
      company: "Les' Copaque Production Sdn. Bhd.",
      team: 'Shah Alam',
      points: [
        'Built LC XPO, the event ticketing and payment platform used at the live event',
        'Integrated Fiuu payments with signature-verified callbacks and on-site payment',
        'Built QR e-tickets: a PDF per order, emailed, then scanned at the venue',
        'Built admin tools for ticket allocation codes, crew management and Excel exports',
        'Maintained the company websites, newsletter and social media',
      ],
      stack: ['Laravel 12', 'Inertia.js', 'Vue 3', 'MySQL', 'Fiuu', 'cPanel'],
    },
    {
      dates: 'Mar 2024 – Sep 2025',
      role: 'Junior Backend Developer',
      company: "Les' Copaque Production Sdn. Bhd.",
      team: 'Team of 3–4 developers',
      points: [
        'Developed LC Ticket: events, checkout, QR tickets and organiser wallet',
        'Supported production on AWS: email queue, server logs and S3 uploads',
        'Contributed to the LC Store e-commerce platform and LCPay payment backend',
        'Designed MySQL schemas and REST APIs between Vue and Laravel',
      ],
      stack: ['Laravel 11', 'Vue 3', 'Docker', 'AWS', 'MySQL'],
    },
  ],

  projects: [
    { name: 'HIS/EMR integration bridge', when: 'Curamed · 2026', what: 'Syncs admissions, transfers, discharges and patient updates from a hospital information system.', part: 'Built it, and onboarded an external HIS vendor through integration testing.', tags: ['Spring Boot', 'HL7 v2', 'MLLP'] },
    { name: 'Nurse-call bridge & hallway display', when: 'Curamed · 2026', what: 'Real-time nurse calls from ward devices to the core system and hallway LCD screens.', part: 'Built the bridge with restart recovery, and designed the display with Code Blue alerts.', tags: ['WebSocket', 'Spring Boot', 'Vue.js'] },
    { name: 'Developer tooling', when: 'Curamed · 2026', what: 'Tools for testing hospital integrations without real devices.', part: 'Built a JavaFX monitoring dashboard and Node.js HIS and Dnake simulators.', tags: ['JavaFX', 'Node.js'] },
    { name: 'LC XPO', when: 'Oct 2025 – Jan 2026', what: 'Ticketing and payment platform for a live event, used by paying customers.', part: 'Built it: Fiuu payments, QR e-tickets, crew scanner and a cron-based email queue on cPanel.', tags: ['Laravel 12', 'Vue 3', 'Fiuu'] },
    { name: 'LC Ticket', when: '2024 – 2025', what: 'Event ticketing marketplace for organisers and buyers.', part: 'Event management, checkout and payment flow, QR tickets and organiser wallet.', tags: ['Laravel 11', 'Docker', 'AWS'] },
    { name: 'LC Store & LCPay', when: '2024 – 2025', what: 'E-commerce platform and its payment backend.', part: 'Contributed in a team of 3–4 developers.', tags: ['Laravel', 'MySQL', 'REST APIs'] },
  ],

  skills: [
    { group: 'Languages', items: 'Java, PHP, JavaScript, HTML, CSS, SQL' },
    { group: 'Backend & integration', items: 'Spring Boot, JHipster, JPA/Hibernate, R2DBC, Laravel, Node.js/Express, REST APIs, WebSocket, HL7 v2 / MLLP' },
    { group: 'Frontend', items: 'Vue.js, Inertia.js, Bootstrap, Tailwind CSS, Vuetify' },
    { group: 'Payments', items: 'Fiuu gateway: signature verification, callback and IPN handling' },
    { group: 'Database', items: 'MySQL, PostgreSQL, Liquibase' },
    { group: 'Cloud & tools', items: 'AWS (S3, monitoring), cPanel, Docker, Git, GitHub, GitLab, JavaFX, Claude Code' },
  ],

  about: [
    'Web and backend developer from Perak, Malaysia. I work from database and API design to Vue.js front ends and production support on AWS and cPanel.',
    'I use AI-assisted development to deliver faster, while owning the requirements, design decisions and testing.',
  ],
  languages: 'Bahasa Malaysia, English',

  education: [
    { title: 'Bachelor of Computer Science (Hons)', where: 'UiTM Kuala Terengganu · 2023' },
    { title: 'Diploma in Computer Science', where: 'UiTM Machang · 2021' },
  ],
  internships: 'Trainer, Aimsity (2023) · Technician, MS Computer (2020)',
}
