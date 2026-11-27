import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { getProjects } from '../../services/api';
import { Github, ExternalLink } from 'lucide-react';

// const FALLBACK = [
//   {
//     title: 'AI-Based Pallet & Case Detection',
//     description: 'Real-time AI-powered object detection system using YOLO and TensorRT, packaged as an Electron desktop app with live monitoring and reporting.',
//     techStack: ['Python', 'Flask', 'YOLO', 'OpenCV', 'PyAV', 'TensorRT', 'Electron.js'],
//     githubUrl: 'https://github.com/SimonLeo28',
//     liveUrl: '',
//   },
//   {
//     title: 'AI Agricultural Risk Prediction',
//     description: 'AI-driven advisory platform that predicts pest and disease risks via environmental/crop data analysis with Agentic AI workflows.',
//     techStack: ['Langflow', 'IBM Granite', 'Python', 'Agentic AI'],
//     githubUrl: 'https://github.com/SimonLeo28',
//     liveUrl: '',
//   },
//   {
//     title: 'AI Currency Detector',
//     description: 'TensorFlow + OpenCV currency detection app deployed with Streamlit for real-time predictions across multiple denominations.',
//     techStack: ['Python', 'TensorFlow', 'OpenCV', 'Streamlit'],
//     githubUrl: 'https://github.com/SimonLeo28',
//     liveUrl: '',
//   },
//   {
//     title: 'KwikStack Admin Panel',
//     description: 'Secure MERN-stack admin dashboard with role-based auth, REST APIs, and efficient MongoDB-powered workflow management.',
//     techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Bcrypt'],
//     githubUrl: 'https://github.com/SimonLeo28',
//     liveUrl: '',
//   },
//   {
//     title: 'Industry Level License Management System',
//     description: 'Built an administrative dashboard for customer, license, and subscription management with secure authentication and role-based access.',
//     techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
//     githubUrl: 'https://github.com/SimonLeo28',
//     liveUrl: '',
//   },
// ];
const FALLBACK = [
  {
    title: 'Industrial Vial Inspection & Reporting System',
    description: 'Internship project for vial manufacturing that synchronizes distributed line inspection data into a central MongoDB reporting platform with batch monitoring, dimensional analytics, rejection reports, live synchronization status, exports, audit logs, and role-based access.',
    techStack: ['Python', 'Flask', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'Chart.js', 'SSE'],
    githubUrl: 'https://github.com/SimonLeo28',
    liveUrl: '',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop&q=80',
  },
  {
    title: 'AI-Based Pallet & Case Detection',
    description: 'Real-time industrial computer vision system for detecting and counting pallets, cartons, and partial pallets from live camera streams, with desktop monitoring and production reporting.',
    techStack: ['Python', 'YOLO', 'OpenCV', 'PyAV', 'TensorRT', 'Flask', 'Electron.js', 'MongoDB'],
    githubUrl: 'https://github.com/SimonLeo28',
    liveUrl: '',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&auto=format&fit=crop&q=80',
  },
  {
    title: 'AI Agricultural Risk Prediction',
    description: 'AI-powered agricultural advisory platform that analyzes environmental and crop-related data to identify potential pest and disease risks using Agentic AI workflows.',
    techStack: ['Python', 'Langflow', 'IBM Granite', 'Agentic AI'],
    githubUrl: 'https://github.com/SimonLeo28',
    liveUrl: '',
    image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=800&auto=format&fit=crop&q=80',
  },
  {
    title: 'AI Currency Object Detector',
    description: 'Computer vision application for detecting and classifying Indian currency denominations from images using deep learning and OpenCV, with an interactive prediction interface.',
    techStack: ['Python', 'TensorFlow', 'OpenCV', 'Streamlit', 'Computer Vision'],
    githubUrl: 'https://github.com/SimonLeo28/ai-currency-object-detector',
    liveUrl: '',
    image: 'https://images.unsplash.com/photo-1580519542036-c47de6196ba5?w=800&auto=format&fit=crop&q=80',
  },
  {
    title: 'KwickStack',
    description: 'Modern developer-focused web platform built with React and Vite, featuring reusable UI components, responsive interfaces, animations, and a structured frontend architecture.',
    techStack: ['React.js', 'Vite', 'Tailwind CSS', 'React Router', 'Framer Motion', 'JavaScript'],
    githubUrl: 'https://github.com/SimonLeo28/kwickstack',
    liveUrl: '',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
  },
  {
    title: 'Nexora 2026',
    description: 'Modern interactive web platform built with a component-driven React architecture, responsive UI, advanced animations, and a production-ready Vite deployment setup.',
    techStack: ['React.js', 'Vite', 'Tailwind CSS', 'React Router', 'GSAP', 'Framer Motion', 'JavaScript'],
    githubUrl: 'https://github.com/SimonLeo28/Nexora-2026',
    liveUrl: '',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
  },
  {
    title: 'Plate Smart',
    description: 'Technology-driven platform designed around food awareness and social impact, with a modern web interface built to support future CSR and community-focused initiatives.',
    techStack: ['React.js', 'Vite', 'Tailwind CSS', 'React Router', 'Axios', 'JavaScript'],
    githubUrl: 'https://github.com/SimonLeo28/Plate_Smart',
    liveUrl: '',
    image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800&auto=format&fit=crop&q=80',
  },
  {
    title: 'My LifeLine',
    description: 'Full-stack web application built around personal safety and emergency assistance, featuring a React frontend and backend services for application data and user workflows.',
    techStack: ['React.js', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT'],
    githubUrl: 'https://github.com/SimonLeo28/MyLifeLine',
    liveUrl: '',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&auto=format&fit=crop&q=80',
  },
  {
    title: 'NEXGEN',
    description: 'Full-stack Next.js web application with a MongoDB-backed architecture, interactive UI components, animations, and database-driven application functionality.',
    techStack: ['Next.js', 'React.js', 'TypeScript', 'MongoDB', 'Mongoose', 'Tailwind CSS', 'Framer Motion'],
    githubUrl: 'https://github.com/SimonLeo28/NEXGEN',
    liveUrl: '',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80',
  },
  {
    title: 'International Conference Management',
    description: 'Modern conference website with responsive layouts, interactive components, forms, navigation, data visualizations, and a component-based frontend architecture.',
    techStack: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'Radix UI', 'React Hook Form', 'Zod', 'Recharts'],
    githubUrl: 'https://github.com/SimonLeo28/InternationalConference',
    liveUrl: '',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80',
  },
  {
    title: 'Jeevan Shanthi',
    description: 'Full-stack web application with a secure Express and MongoDB backend, authentication, validation, security middleware, email functionality, and database-driven workflows.',
    techStack: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Bcrypt', 'Helmet'],
    githubUrl: 'https://github.com/SimonLeo28/JeevanShanthiBackend',
    liveUrl: '',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&auto=format&fit=crop&q=80',
  },
  {
    title: 'Bike Preference Analytics',
    description: 'Data analysis and visualization project exploring motorcycle preferences using statistical analysis, machine learning, interactive dashboards, and Python-based data processing.',
    techStack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow', 'Plotly', 'Streamlit', 'Matplotlib'],
    githubUrl: 'https://github.com/SimonLeo28/Bike_Preference_Survey',
    liveUrl: '',
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800&auto=format&fit=crop&q=80',
  },
  {
    title: 'Developer Portfolio',
    description: 'Responsive developer portfolio showcasing projects, technical skills, experience, and interactive UI components with a modern frontend architecture.',
    techStack: ['React.js', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router', 'JavaScript'],
    githubUrl: 'https://github.com/SimonLeo28/devfolio',
    liveUrl: '',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80',
  },
];

// Gradient covers per project
const COVERS = [
  'from-cyan-500/20 to-blue-900/40',
  'from-violet-500/20 to-purple-900/40',
  'from-sky-500/20 to-indigo-900/40',
  'from-fuchsia-500/20 to-purple-900/40',
];

export default function Projects() {
  const { ref, isInView } = useScrollAnimation();
  const [projects, setProjects] = useState(FALLBACK);

  useEffect(() => {
    getProjects().then(r => {
      if (r.data.data?.length) {
        const merged = [...FALLBACK];

        r.data.data.forEach((apiProject) => {
          const existingIndex = merged.findIndex(
            (project) => project.title.toLowerCase() === apiProject.title.toLowerCase()
          );

          if (existingIndex >= 0) {
            merged[existingIndex] = { ...merged[existingIndex], ...apiProject };
          } else {
            merged.push(apiProject);
          }
        });

        setProjects(merged);
      }
    }).catch(() => { });
  }, []);

  return (
    <section id="projects" className="py-24 bg-white dark:bg-surface-dark overflow-hidden">
      <div className="section-wrapper" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-accent" />
            <span className="font-mono text-sm text-accent tracking-wider uppercase">Work</span>
            <div className="h-px w-8 bg-accent" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
            A selection of AI and full-stack projects built in production environments.
          </p>
        </motion.div>

        {/* Project grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {projects.map((project, i) => {
            const isFeatured = i === 0;
            const projectUrl = project.liveUrl || project.githubUrl;
            const linkLabel = project.liveUrl
              ? `Open ${project.title} live project`
              : `View ${project.title} on GitHub`;

            return (
              <motion.article
                key={`${project.title}-${i}`}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: Math.min(0.08 * i, 0.48), duration: 0.45 }}
                className={`group relative h-full ${isFeatured ? 'sm:col-span-2 lg:col-span-2' : ''}`}
              >
                {projectUrl ? (
                  <a
                    href={projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={linkLabel}
                    className="block h-full rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-white dark:focus-visible:ring-offset-surface-dark"
                  >
                    <div className="h-full overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 shadow-lg shadow-black/5 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-accent/50 group-hover:shadow-xl group-hover:shadow-accent/10 dark:border-surface-border dark:bg-surface-card">
                      <div className={`relative overflow-hidden bg-surface-dark ${isFeatured ? 'h-64 md:h-72' : 'h-52'}`}>
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={`${project.title} project preview`}
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            loading="lazy"
                          />
                        ) : (
                          <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${COVERS[i % COVERS.length]}`}>
                            <div className="absolute inset-0 grid-bg opacity-40" />
                            <span className="relative z-10 font-display text-4xl font-bold text-white/25" aria-hidden="true">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                          </div>
                        )}

                        <div className="absolute inset-0 bg-gradient-to-t from-surface-card via-surface-card/20 to-black/20" />
                        <div className="absolute left-4 top-4 rounded-md border border-white/20 bg-surface-dark/70 px-2.5 py-1 font-mono text-[11px] text-white/90 backdrop-blur-md">
                          #{String(i + 1).padStart(2, '0')}
                        </div>
                        {isFeatured && (
                          <div className="absolute bottom-4 left-4 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-accent backdrop-blur-md">
                            Featured project
                          </div>
                        )}
                        <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-surface-dark">
                          {project.liveUrl ? <ExternalLink size={17} /> : <Github size={17} />}
                        </div>
                      </div>

                      <div className="flex min-h-[230px] flex-col p-5 md:p-6">
                        <h3 className="mb-3 font-display text-xl font-semibold leading-snug text-gray-900 transition-colors group-hover:text-accent dark:text-white">
                          {project.title}
                        </h3>
                        <p className="mb-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                          {project.description}
                        </p>
                        <div className="mt-auto flex flex-wrap gap-1.5">
                          {(project.techStack || []).slice(0, isFeatured ? 8 : 6).map((tech) => (
                            <span key={tech} className="tech-badge">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </a>
                ) : (
                  <div className="h-full overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 shadow-lg shadow-black/5 dark:border-surface-border dark:bg-surface-card">
                    {/* Existing projects remain visible even when no link is configured. */}
                    {project.image && (
                      <img src={project.image} alt={`${project.title} project preview`} className="h-52 w-full object-cover" loading="lazy" />
                    )}
                    <div className="p-5">
                      <h3 className="font-display text-xl font-semibold text-gray-900 dark:text-white">{project.title}</h3>
                      <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">{project.description}</p>
                    </div>
                  </div>
                )}
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
