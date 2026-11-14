import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { getExperiences } from '../../services/api';
import { Briefcase, GraduationCap, Calendar, MapPin, ChevronRight } from 'lucide-react';
import TiltCard from '../effects/TiltCard';

const FALLBACK = [
  {
    type: 'work', title: 'Software Development Intern', company: 'Saatvik Solutions', location: 'Bengaluru',
    startDate: 'Mar 2026', endDate: '', current: true,
    description: ['Developed AI-powered applications using Python, Flask, OpenCV, YOLO, PyAV, and TensorRT.', 'Built real-time video processing and object detection systems for industrial monitoring.', 'Optimized AI model performance, detection accuracy, and application efficiency.'],
    skills: ['Python', 'Flask', 'YOLO', 'OpenCV', 'TensorRT'],
  },
  {
    type: 'work', title: 'Product Development Intern', company: 'Yuvamytr', location: 'Bengaluru',
    startDate: 'Dec 2024', endDate: 'Mar 2026', current: false,
    description: ['Developed and tested scalable web applications and admin dashboards.', 'Designed and optimized the KwikStack admin panel for workflow efficiency.', 'Worked on backend APIs, authentication systems, and MongoDB integration.'],
    skills: ['React.js', 'Node.js', 'MongoDB'],
  },
  {
    type: 'education', title: 'BE in Information Technology', company: 'Amruta Institute (VTU)', location: 'Bengaluru',
    startDate: 'Sep 2023', endDate: 'Jul 2027', current: true,
    description: ['CGPA: 8.9'], skills: [],
  },
  {
    type: 'education', title: 'Pre-University (PCMC)', company: 'MS Ramaiah College', location: 'Bengaluru',
    startDate: 'Jul 2021', endDate: 'Mar 2023', current: false,
    description: [], skills: [],
  },
];

export default function Experience() {
  const { ref, isInView } = useScrollAnimation(0.05);
  const [items, setItems] = useState(FALLBACK);
  const [tab, setTab] = useState('all');

  useEffect(() => {
    getExperiences().then(r => setItems(r.data.data)).catch(() => {});
  }, []);

  const filtered = tab === 'all' ? items : items.filter(i => i.type === tab);

  return (
    <section id="experience" className="py-24 bg-gray-50 dark:bg-surface-card">
      <div className="section-wrapper" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-accent" />
            <span className="font-mono text-sm text-accent tracking-wider uppercase">Journey</span>
            <div className="h-px w-8 bg-accent" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Experience &amp; <span className="gradient-text">Education</span>
          </h2>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }} className="flex justify-center gap-2 mb-10"
        >
          {[['all','All'],['work','Work'],['education','Education']].map(([val, label]) => (
            <button
              key={val} onClick={() => setTab(val)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                tab === val ? 'bg-accent text-surface-dark' : 'border border-gray-200 dark:border-surface-border text-gray-600 dark:text-gray-400 hover:border-accent/40 hover:text-accent'
              }`}
            >
              {label}
            </button>
          ))}
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-accent/40 via-accent/20 to-transparent" />

          <div className="space-y-6">
            {filtered.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.1 * i, duration: 0.5 }}
                className="relative pl-16"
              >
                {/* Icon */}
                <div className={`absolute left-0 w-12 h-12 rounded-xl flex items-center justify-center border-2 ${
                  item.type === 'work'
                    ? 'bg-accent/10 border-accent/40 text-accent'
                    : 'bg-blue-500/10 border-blue-500/40 text-blue-400'
                }`}>
                  {item.type === 'work'
                    ? <Briefcase size={18} />
                    : <GraduationCap size={18} />
                  }
                </div>

                {/* Card */}
                <TiltCard maxTilt={4}>
                  <div className="p-5 rounded-2xl border border-gray-200 dark:border-surface-border bg-white dark:bg-surface-dark hover:border-accent/40 transition-colors shadow-md group">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                      <div>
                        <h3 className="font-display font-semibold text-gray-900 dark:text-white group-hover:text-accent transition-colors">
                          {item.title}
                        </h3>
                        <div className="flex flex-wrap gap-3 text-sm text-gray-500 dark:text-gray-500 mt-1">
                          <span className="flex items-center gap-1">
                            <ChevronRight size={12} className="text-accent" />{item.company}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin size={12} />{item.location}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-mono text-gray-400 dark:text-gray-500 shrink-0">
                        <Calendar size={11} />
                        {item.startDate} — {item.current ? <span className="text-accent">Present</span> : item.endDate}
                      </div>
                    </div>

                    {item.description?.length > 0 && (
                      <ul className="space-y-1.5 mb-3">
                        {item.description.map((d, j) => (
                          <li key={j} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-accent shrink-0" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    )}

                    {item.skills?.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100 dark:border-surface-border">
                        {item.skills.map(s => (
                          <span key={s} className="tech-badge text-xs">{s}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
