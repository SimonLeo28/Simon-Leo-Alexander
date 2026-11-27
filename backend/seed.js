/**
 * Seed script — populates MongoDB with Simon's portfolio data from resume.
 * Run: node seed.js
 */
const mongoose = require('mongoose');
const dotenv   = require('dotenv');
dotenv.config();

const Project       = require('./models/Project');
const Skill         = require('./models/Skill');
const Experience    = require('./models/Experience');
const Certification = require('./models/Certification');

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio';

const projects = [
  {
    title: 'Industrial Vial Inspection & Reporting System',
    description: 'Internship project for vial manufacturing that synchronizes distributed line inspection data into a central MongoDB reporting platform with batch monitoring, dimensional analytics, rejection reports, live synchronization status, exports, audit logs, and role-based access.',
    techStack: ['Python', 'Flask', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'Chart.js', 'SSE'],
    githubUrl: 'https://github.com/SimonLeo28',
    liveUrl: '',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop&q=80',
    featured: true,
    order: 1,
  },
  {
    title: 'AI-Based Pallet & Case Detection System',
    description: 'Real-time AI-powered pallet and case detection system using YOLO and TensorRT, packaged as an Electron desktop application with live monitoring and reporting features.',
    techStack: ['Python', 'Flask', 'YOLO', 'OpenCV', 'PyAV', 'TensorRT', 'Electron.js'],
    githubUrl: 'https://github.com/SimonLeo28',
    liveUrl: '',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&auto=format&fit=crop&q=80',
    featured: true,
    order: 2,
  },
  {
    title: 'AI-Powered Agricultural Risk Prediction',
    description: 'AI-driven agricultural advisory platform that predicts pest and disease risks using environmental and crop data analysis with Agentic AI workflows for proactive farming recommendations.',
    techStack: ['Langflow', 'IBM Granite', 'Python', 'Agentic AI'],
    githubUrl: 'https://github.com/SimonLeo28',
    liveUrl: '',
    image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=800&auto=format&fit=crop&q=80',
    featured: true,
    order: 3,
  },
  {
    title: 'AI Currency Detector',
    description: 'AI-based currency detection application using TensorFlow and OpenCV, deployed with Streamlit for real-time predictions with high accuracy across multiple denominations.',
    techStack: ['Python', 'TensorFlow', 'OpenCV', 'Streamlit'],
    githubUrl: 'https://github.com/SimonLeo28/ai-currency-object-detector',
    liveUrl: '',
    image: 'https://images.unsplash.com/photo-1580519542036-c47de6196ba5?w=800&auto=format&fit=crop&q=80',
    featured: true,
    order: 4,
  },
  {
    title: 'KwickStack',
    description: 'Modern developer-focused web platform built with React and Vite, featuring reusable UI components, responsive interfaces, animations, and a structured frontend architecture.',
    techStack: ['React.js', 'Vite', 'Tailwind CSS', 'React Router', 'Framer Motion', 'JavaScript'],
    githubUrl: 'https://github.com/SimonLeo28/kwickstack',
    liveUrl: '',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
    featured: false,
    order: 5,
  },
  {
    title: 'Nexora 2026',
    description: 'Modern interactive web platform built with a component-driven React architecture, responsive UI, advanced animations, and a production-ready Vite deployment setup.',
    techStack: ['React.js', 'Vite', 'Tailwind CSS', 'React Router', 'GSAP', 'Framer Motion', 'JavaScript'],
    githubUrl: 'https://github.com/SimonLeo28/Nexora-2026',
    liveUrl: '',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
    featured: false,
    order: 6,
  },
  {
    title: 'Plate Smart',
    description: 'Technology-driven platform designed around food awareness and social impact, with a modern web interface built to support future CSR and community-focused initiatives.',
    techStack: ['React.js', 'Vite', 'Tailwind CSS', 'React Router', 'Axios', 'JavaScript'],
    githubUrl: 'https://github.com/SimonLeo28/Plate_Smart',
    liveUrl: '',
    image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800&auto=format&fit=crop&q=80',
    featured: false,
    order: 7,
  },
  {
    title: 'My LifeLine',
    description: 'Full-stack web application built around personal safety and emergency assistance, featuring a React frontend and backend services for application data and user workflows.',
    techStack: ['React.js', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT'],
    githubUrl: 'https://github.com/SimonLeo28/MyLifeLine',
    liveUrl: '',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&auto=format&fit=crop&q=80',
    featured: false,
    order: 8,
  },
  {
    title: 'NEXGEN',
    description: 'Full-stack Next.js web application with a MongoDB-backed architecture, interactive UI components, animations, and database-driven application functionality.',
    techStack: ['Next.js', 'React.js', 'TypeScript', 'MongoDB', 'Mongoose', 'Tailwind CSS', 'Framer Motion'],
    githubUrl: 'https://github.com/SimonLeo28/NEXGEN',
    liveUrl: '',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80',
    featured: false,
    order: 9,
  },
  {
    title: 'International Conference Management',
    description: 'Modern conference website with responsive layouts, interactive components, forms, navigation, data visualizations, and a component-based frontend architecture.',
    techStack: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'Radix UI', 'React Hook Form', 'Zod', 'Recharts'],
    githubUrl: 'https://github.com/SimonLeo28/InternationalConference',
    liveUrl: '',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80',
    featured: false,
    order: 10,
  },
  {
    title: 'Jeevan Shanthi',
    description: 'Full-stack web application with a secure Express and MongoDB backend, authentication, validation, security middleware, email functionality, and database-driven workflows.',
    techStack: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Bcrypt', 'Helmet'],
    githubUrl: 'https://github.com/SimonLeo28/JeevanShanthiBackend',
    liveUrl: '',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&auto=format&fit=crop&q=80',
    featured: false,
    order: 11,
  },
  {
    title: 'Bike Preference Analytics',
    description: 'Data analysis and visualization project exploring motorcycle preferences using statistical analysis, machine learning, interactive dashboards, and Python-based data processing.',
    techStack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow', 'Plotly', 'Streamlit', 'Matplotlib'],
    githubUrl: 'https://github.com/SimonLeo28/Bike_Preference_Survey',
    liveUrl: '',
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800&auto=format&fit=crop&q=80',
    featured: false,
    order: 12,
  },
  {
    title: 'Developer Portfolio',
    description: 'Responsive developer portfolio showcasing projects, technical skills, experience, and interactive UI components with a modern frontend architecture.',
    techStack: ['React.js', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router', 'JavaScript'],
    githubUrl: 'https://github.com/SimonLeo28/devfolio',
    liveUrl: '',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80',
    featured: false,
    order: 13,
  },
];

const skills = [
  // Languages
  { name: 'Python',         category: 'Languages',  level: 90, order: 1 },
  { name: 'JavaScript',     category: 'Languages',  level: 85, order: 2 },
  { name: 'HTML5 / CSS3',   category: 'Languages',  level: 90, order: 3 },
  // AI & ML
  { name: 'OpenCV',         category: 'AI & ML',    level: 88, order: 1 },
  { name: 'YOLO',           category: 'AI & ML',    level: 85, order: 2 },
  { name: 'TensorRT',       category: 'AI & ML',    level: 80, order: 3 },
  { name: 'TensorFlow',     category: 'AI & ML',    level: 78, order: 4 },
  { name: 'Langflow',       category: 'AI & ML',    level: 82, order: 5 },
  { name: 'IBM Granite',    category: 'AI & ML',    level: 78, order: 6 },
  { name: 'Computer Vision',category: 'AI & ML',    level: 87, order: 7 },
  { name: 'Agentic AI',     category: 'AI & ML',    level: 80, order: 8 },
  // Frontend
  { name: 'React.js',       category: 'Frontend',   level: 85, order: 1 },
  { name: 'Next.js',        category: 'Frontend',   level: 78, order: 2 },
  { name: 'Tailwind CSS',   category: 'Frontend',   level: 88, order: 3 },
  // Backend
  { name: 'Flask',          category: 'Backend',    level: 85, order: 1 },
  { name: 'Node.js',        category: 'Backend',    level: 82, order: 2 },
  { name: 'Express.js',     category: 'Backend',    level: 82, order: 3 },
  { name: 'REST APIs',      category: 'Backend',    level: 88, order: 4 },
  // Databases
  { name: 'MongoDB',        category: 'Databases',  level: 82, order: 1 },
  { name: 'PostgreSQL',     category: 'Databases',  level: 72, order: 2 },
  // Tools
  { name: 'Git / GitHub',   category: 'Tools',      level: 88, order: 1 },
  { name: 'Electron.js',    category: 'Tools',      level: 75, order: 2 },
  { name: 'Vercel / Netlify',category: 'Tools',     level: 83, order: 3 },
];

const experiences = [
  {
    type: 'work',
    title: 'Software Development Intern',
    company: 'Saatvik Solutions',
    location: 'Bengaluru',
    startDate: 'Mar 2026',
    endDate: '',
    current: true,
    description: [
      'Developed AI-powered applications using Python, Flask, OpenCV, YOLO, PyAV, and TensorRT.',
      'Built real-time video processing and object detection systems for industrial monitoring.',
      'Optimized AI model performance, detection accuracy, and application efficiency.',
      'Collaborated with teams using Git/GitHub for debugging and feature improvements.',
    ],
    skills: ['Python', 'Flask', 'YOLO', 'OpenCV', 'TensorRT'],
    order: 1,
  },
  {
    type: 'work',
    title: 'Product Development Intern',
    company: 'Yuvamytr',
    location: 'Bengaluru',
    startDate: 'Dec 2024',
    endDate: 'Mar 2026',
    current: false,
    description: [
      'Developed and tested scalable web applications and admin dashboards.',
      'Designed and optimized the KwikStack admin panel for workflow efficiency.',
      'Worked on backend APIs, authentication systems, and MongoDB integration.',
    ],
    skills: ['React.js', 'Node.js', 'MongoDB', 'Express.js'],
    order: 2,
  },
  {
    type: 'education',
    title: 'Bachelor of Engineering in Information Technology',
    company: 'Amruta Institute of Engineering and Management Sciences',
    location: 'Bengaluru (VTU)',
    startDate: 'Sep 2023',
    endDate: 'Jul 2027',
    current: true,
    description: ['CGPA: 8.9'],
    skills: [],
    order: 3,
  },
  {
    type: 'education',
    title: 'Pre-University Education (PCMC)',
    company: 'MS Ramaiah College of Arts, Science and Commerce',
    location: 'Bengaluru',
    startDate: 'Jul 2021',
    endDate: 'Mar 2023',
    current: false,
    description: [],
    skills: [],
    order: 4,
  },
];

const certifications = [
  { title: 'IBM Cloud and Langflow',          issuer: 'EduNet Foundation',  order: 1 },
  { title: 'Full Stack Development (MERN)',    issuer: 'Yuvamytr',           order: 2 },
  { title: 'Programming in Java',             issuer: 'NPTEL',              order: 3 },
  { title: 'Java with Eclipse',               issuer: 'Udemy',              order: 4 },
  { title: 'AI Prompt Engineering',           issuer: 'Be10x',              order: 5 },
];

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('✅ Connected to MongoDB');

  await Promise.all([
    Project.deleteMany({}),
    Skill.deleteMany({}),
    Experience.deleteMany({}),
    Certification.deleteMany({}),
  ]);

  await Promise.all([
    Project.insertMany(projects),
    Skill.insertMany(skills),
    Experience.insertMany(experiences),
    Certification.insertMany(certifications),
  ]);

  console.log('🌱 Seeded: projects, skills, experiences, certifications');
  await mongoose.disconnect();
}

seed().catch((err) => { console.error(err); process.exit(1); });
