// Central content file — edit this to update the entire portfolio.
// Keeping copy separate from components makes the site easy to extend later.

export const profile = {
  name: 'Jishu Prakash',
  initials: 'JP',
  role: 'Full-Stack Developer',
  subRoles: ['Full-Stack Developer', 'AI/ML Enthusiast', 'MERN Developer', 'Problem Solver'],
  tagline: 'Building impactful software, one clean commit at a time.',
  location: 'Vijayawada, Andhra Pradesh, India',
  email: '2300030281cseh1@gmail.com',
  phone: '+91 8340787319',
  photo: '/profile.jpg',
  resume: '/Jishu_Prakash_Resume.pdf',
  socials: {
    github: 'https://github.com/jishuprakash',
    linkedin: 'https://www.linkedin.com/in/jishuprakash/',
    leetcode: 'https://leetcode.com/u/klu2300030281/',
    email: 'mailto:2300030281cseh1@gmail.com',
  },
};

export const about = {
  eyebrow: '👋 Get to Know Me',
  roleBadge: 'AI & Full-Stack Developer',
  paragraphs: [
    "I'm a pre-final year CSE student at K L Deemed to be University, passionate about building impactful software and solving real-world problems.",
    'I build modern web apps with Spring Boot, React, the MERN stack, and Django — and I contribute to LLM training through data annotation and model evaluation.',
    'I love turning ideas into clean, user-friendly products while sharpening my Data Structures, Algorithms, and CS fundamentals.',
    'Beyond code, I sketch, paint, read, and keep up with AI, cloud, and software engineering trends. 💙',
  ],
  highlights: [
    { label: 'Projects Built', value: '5+' },
    { label: 'Technologies', value: '20+' },
    { label: 'DSA Problems Solved', value: '500+' },
    { label: 'Internship Experience', value: '3 Mo.' },
  ],
  // Tech badge row — icon is matched by name inside About.jsx
  techBadges: [
    { name: 'Spring Boot' },
    { name: 'React' },
    { name: 'Node.js' },
    { name: 'Python' },
    { name: 'Java' },
    { name: 'MongoDB' },
    { name: 'MySQL' },
    { name: 'AWS' },
    { name: 'Docker' },
    { name: 'Git' },
    { name: 'LLMs' },
  ],
};

export const whatIDo = {
  title: 'What I Do?',
  intro: 'Well, there is a lot to talk about this; however, I am going to mention a few.',
  tags: ['python', 'java', 'javascript', 'reactjs', 'spring-boot', 'sql-database', 'docker', 'aws'],
  bullets: [
    'Building full-stack web apps with the MERN stack, Spring Boot, and Django.',
    'Designing secure REST APIs with JWT authentication and clean architecture.',
    'Solving real-world problems with Machine Learning and data-driven thinking.',
    'Curating and evaluating datasets to improve LLM performance and reliability.',
    'Containerizing and deploying applications using Docker and AWS.',
    'Sharpening problem-solving with strong Data Structures & Algorithms fundamentals.',
  ],
  categories: [
    {
      title: 'Languages & Core',
      accent: 'violet',
      items: ['Python', 'Java', 'C++', 'C', 'SQL', 'JavaScript', 'DSA'],
    },
    {
      title: 'Backend & Databases',
      accent: 'cyan',
      items: ['Node.js', 'Express.js', 'Spring Boot', 'Django', 'REST APIs', 'MySQL', 'MongoDB', 'Firebase', 'JWT'],
    },
    {
      title: 'Frontend & Tools',
      accent: 'coral',
      items: ['React JS', 'JSX', 'Redux', 'HTML', 'CSS', 'Bootstrap', 'Docker', 'Git', 'AWS'],
    },
  ],
};

export const experience = [
  {
    role: 'AI/LLM Intern',
    company: 'Ethara AI',
    logo: '/ethara-logo.jpg',
    link: 'https://www.ethara.ai/',
    duration: 'Mar 2026 — May 2026',
    points: [
      'Curated and validated high-quality datasets for LLM training and evaluation, improving model performance and data integrity.',
      'Built Python-based data pipelines with AI Ops and QA teams, enhancing dataset reliability for continuous model enhancement.',
    ],
  },
];

// Self-assessed proficiency levels shown as progress bars.
export const proficiency = [
  { label: 'Programming / DSA', value: 90 },
  { label: 'Web Development (MERN & React)', value: 88 },
  { label: 'Backend & REST APIs', value: 85 },
  { label: 'Machine Learning / AI', value: 80 },
  { label: 'Database Management', value: 82 },
  { label: 'Cloud & DevOps (AWS, Docker)', value: 78 },
  { label: 'Problem Solving', value: 88 },
  { label: 'Communication & Teamwork', value: 80 },
];

export const projectCategories = ['All', 'Full Stack', 'MERN', 'React', 'AI'];

export const projects = [
  {
    title: 'PadhaiXpress',
    description:
      'A scalable education platform serving 1,000+ active users with centralized access to study materials and academic resources through a responsive web app.',
    highlights: [
      'Designed a responsive UI with React and integrated live order data using Firebase.',
      'Containerized the deployment pipeline with Docker for reliable, repeatable releases.',
    ],
    tech: ['MERN', 'SQL', 'JWT', 'Docker'],
    categories: ['Full Stack', 'MERN'],
    liveLink: 'https://www.padhaixpress.in/',
    codeLink: 'https://github.com/jishuprakash',
    featured: true,
  },
  {
    title: 'Expense Tracker',
    description:
      'A full-stack expense tracking application with secure JWT authentication and multi-account financial management.',
    highlights: [
      'Built an interactive analytics dashboard using Recharts for spending insights.',
      'Containerized the application with Docker for streamlined deployment.',
    ],
    tech: ['MERN', 'JWT', 'Recharts', 'Docker'],
    categories: ['Full Stack', 'MERN'],
    liveLink: '',
    codeLink: 'https://github.com/jishuprakash',
    featured: false,
  },
  {
    title: 'Real-Time Collaborative Code Editor',
    description: 'A real-time code editor enabling multi-user sync with secure authentication and low-latency collaboration.',
    highlights: [
      'Enabled Socket.IO-powered live collaboration between multiple users.',
      'Optimized low-latency REST APIs for a smooth, responsive editing experience.',
    ],
    tech: ['React', 'Node.js', 'Socket.IO', 'Express.js'],
    categories: ['Full Stack', 'React'],
    liveLink: '',
    codeLink: 'https://github.com/jishuprakash',
    featured: false,
  },
  {
    title: 'RideSync',
    description:
      'A smart ride-sharing and cost-splitting platform that helps groups coordinate shared rides and split travel expenses fairly, with a live deployed demo.',
    highlights: [
      'Built a clean, responsive interface for planning and coordinating shared rides.',
      'Deployed a live client on Vercel so anyone can try the demo instantly.',
    ],
    tech: ['React', 'JavaScript', 'Vercel'],
    categories: ['Full Stack', 'React'],
    liveLink: 'https://ride-sync-client-taupe.vercel.app/',
    codeLink: 'https://github.com/jishuprakash',
    featured: true,
  },
  {
    title: 'CampusHub',
    description:
      'A full-stack campus community platform built with decoupled frontend and backend services, containerized with Docker Compose for consistent local and deployment environments.',
    highlights: [
      'Architected separate frontend and backend services for independent development and scaling.',
      'Configured Docker Compose to orchestrate multi-service setup with a single command.',
    ],
    tech: ['MERN', 'Docker'],
    categories: ['Full Stack', 'MERN'],
    liveLink: '',
    codeLink: 'https://github.com/jishuprakash/Campushub',
    featured: false,
  },
];

export const education = [
  {
    school: 'K L Deemed to be University (K L E F), Vijayawada',
    degree: 'B.Tech, Computer Science and Engineering',
    duration: '2023 — 2027',
    detail: 'CGPA: 8.4 / 10',
    description:
      'Studying at a NAAC A++ accredited university while building a strong foundation in Computer Science through coursework in Data Structures, Algorithms, DBMS, Operating Systems, Computer Networks, and Artificial Intelligence.',
  },
];

// Certifications shown in the dark "spotlight" Certifications section.
// badgeImage = an actual certificate/badge screenshot; icon-only certs (no
// image supplied) fall back to a brand icon rendered in the component.
export const certifications = [
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    year: '2026',
    badgeImage: '/certs/aws-cloud-practitioner.jpg',
    verifyLink: 'https://aws.amazon.com/verification',
    verifyLabel: 'Verify Credentials',
    meta: 'Validation No. c90a79b731b24ed7972ece3103d1f98c',
  },
  {
    title: 'MongoDB Associate Developer',
    issuer: 'MongoDB',
    year: '2026',
    badgeImage: '/certs/mongodb-associate-developer.jpg',
    verifyLink: 'https://www.credly.com/go/XAxpQ7y9',
    verifyLabel: 'Verify Credentials',
    meta: 'Issued 21 Jun 2026',
  },
  {
    title: 'Python (Basic) Certified',
    issuer: 'HackerRank',
    year: '2026',
    icon: 'hackerrank',
    verifyLink: '',
    verifyLabel: 'HackerRank',
    meta: 'Issued June 2026',
  },
  {
    title: '500+ Problems Solved',
    issuer: 'LeetCode & CodeChef',
    year: '2026',
    icon: 'leetcode',
    verifyLink: 'https://leetcode.com/u/klu2300030281/',
    verifyLabel: 'View Profile',
    meta: 'Strong DSA foundation',
  },
];

export const meetInfo = {
  availability: {
    days: 'Monday – Friday',
    hours: '10:00 AM – 7:00 PM (IST)',
  },
  responseTime: 'I usually reply within 24 hours.',
  // NOTE: no calendar-booking backend is connected yet, so these all route
  // to a pre-filled email requesting that specific meeting type. Swap the
  // href for a real Calendly/Cal.com link once one is set up.
  scheduleOptions: [
    {
      label: 'Google Meet',
      href: `mailto:${profile.email}?subject=${encodeURIComponent('Google Meet request')}&body=${encodeURIComponent('Hi Jishu, I would like to schedule a Google Meet call. Here are a few times that work for me:')}`,
    },
    {
      label: 'Zoom',
      href: `mailto:${profile.email}?subject=${encodeURIComponent('Zoom call request')}&body=${encodeURIComponent('Hi Jishu, I would like to schedule a Zoom call. Here are a few times that work for me:')}`,
    },
    {
      label: 'Microsoft Teams',
      href: `mailto:${profile.email}?subject=${encodeURIComponent('Microsoft Teams meeting request')}&body=${encodeURIComponent('Hi Jishu, I would like to schedule a Teams meeting. Here are a few times that work for me:')}`,
    },
  ],
  whatsapp: `https://wa.me/${profile.phone.replace(/[^\d]/g, '')}`,
};

export const navLinks = [
  { label: 'Home', href: '#home', type: 'hash' },
  { label: 'About', href: '#about', type: 'hash' },
  { label: 'Skills', href: '#skills', type: 'hash' },
  { label: 'Experience', href: '#experience', type: 'hash' },
  { label: 'Projects', href: '#projects', type: 'hash' },
  { label: 'Education', href: '#education', type: 'hash' },
  { label: 'Contact', href: '#contact', type: 'hash' },
  { label: "Let's Meet", href: '/meet', type: 'route' },
];
