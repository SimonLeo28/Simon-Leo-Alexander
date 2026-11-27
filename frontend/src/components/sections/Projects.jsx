import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { getProjects } from '../../services/api';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Github, ExternalLink, ArrowLeft, ArrowRight } from 'lucide-react';
import TiltCard from '../effects/TiltCard';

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

        {/* Swiper */}
        <motion.div
          initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="relative"
        >
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
            pagination={{ clickable: true, el: '.swiper-pagination-custom' }}
            navigation={{ prevEl: '.swiper-btn-prev', nextEl: '.swiper-btn-next' }}
            breakpoints={{
              640: { slidesPerView: 1.5 },
              900: { slidesPerView: 2.2 },
              1200: { slidesPerView: 2.8 },
            }}
            className="pb-12"
          >
            {projects.map((project, i) => (
              <SwiperSlide key={i} className="h-auto">
                <TiltCard maxTilt={5} className="h-full">
                  <div className="rounded-2xl border border-gray-200 dark:border-surface-border bg-gray-50 dark:bg-surface-card overflow-hidden group h-full flex flex-col justify-between shadow-lg shadow-black/5 hover:border-accent/40 transition-colors">
                    {/* Cover Image & Overlay */}
                    <div className="h-48 relative overflow-hidden bg-surface-dark shrink-0">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                          loading="lazy"
                        />
                      ) : (
                        <div className={`w-full h-full bg-gradient-to-br ${COVERS[i % COVERS.length]} flex items-center justify-center`}>
                          <div className="absolute inset-0 grid-bg opacity-40" />
                          <div className="relative z-10 font-display font-bold text-3xl text-white/20 select-none">
                            {String(i + 1).padStart(2, '0')}
                          </div>
                        </div>
                      )}

                      {/* Smooth dark gradient overlay for text readability */}
                      <div className="absolute inset-0 bg-gradient-to-t from-surface-card via-surface-card/30 to-black/30 pointer-events-none" />

                      {/* Project Index Pill */}
                      <div className="absolute top-3 left-3 px-2 py-0.5 rounded-md glass border border-white/20 text-[11px] font-mono text-white/90 backdrop-blur-md shadow-sm">
                        #{String(i + 1).padStart(2, '0')}
                      </div>

                      {/* Hover action buttons */}
                      <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50 backdrop-blur-xs">
                        {project.githubUrl && (
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                            className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-accent hover:border-accent hover:text-surface-dark transition-all shadow-md hover:scale-110"
                            aria-label={`View ${project.title} on GitHub`}
                          >
                            <Github size={16} />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                            className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-accent hover:border-accent hover:text-surface-dark transition-all shadow-md hover:scale-110"
                            aria-label={`View live demo of ${project.title}`}
                          >
                            <ExternalLink size={16} />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-accent transition-colors leading-snug">
                          {project.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed line-clamp-3">
                          {project.description}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {(project.techStack || []).map(t => (
                          <span key={t} className="tech-badge text-xs">{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom navigation */}
          <div className="flex items-center justify-center gap-4 mt-4">
            <button className="swiper-btn-prev w-10 h-10 rounded-full flex items-center justify-center border border-gray-200 dark:border-surface-border text-gray-500 dark:text-gray-400 hover:text-accent hover:border-accent/50 transition-all">
              <ArrowLeft size={16} />
            </button>
            <div className="swiper-pagination-custom flex gap-1" />
            <button className="swiper-btn-next w-10 h-10 rounded-full flex items-center justify-center border border-gray-200 dark:border-surface-border text-gray-500 dark:text-gray-400 hover:text-accent hover:border-accent/50 transition-all">
              <ArrowRight size={16} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
