import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { getCertifications } from '../../services/api';
import { Award, ExternalLink } from 'lucide-react';

const FALLBACK = [
  { title: 'IBM Cloud and Langflow',        issuer: 'EduNet Foundation' },
  { title: 'Full Stack Development (MERN)', issuer: 'Yuvamytr' },
  { title: 'Programming in Java',           issuer: 'NPTEL' },
  { title: 'Java with Eclipse',             issuer: 'Udemy' },
  { title: 'AI Prompt Engineering',         issuer: 'Be10x' },
];

const HACKATHONS = [
  'IBM SkillBuild — Selected for Project Exhibition',
  'Smart India Hackathon — AIEMS Bengaluru',
  'Electrolyton — CMRIT',
  'Prathira — Sambhram Institute of Technology',
  'TechZone Nationals — JNNCE Shivamogga',
];

export default function Certifications() {
  const { ref, isInView } = useScrollAnimation();
  const [certs, setCerts] = useState(FALLBACK);

  useEffect(() => {
    getCertifications().then(r => {
      if (r.data.data?.length) setCerts(r.data.data);
    }).catch(() => {});
  }, []);

  return (
    <section id="certifications" className="py-24 bg-gray-50 dark:bg-surface-card">
      <div className="section-wrapper" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-accent" />
            <span className="font-mono text-sm text-accent tracking-wider uppercase">Credentials</span>
            <div className="h-px w-8 bg-accent" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Certifications &amp; <span className="gradient-text">Hackathons</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Certs */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.1 }} className="font-display font-semibold text-gray-900 dark:text-white mb-5 flex items-center gap-2"
            >
              <Award size={18} className="text-accent" /> Certifications
            </motion.h3>
            <div className="space-y-3">
              {certs.map((cert, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  whileHover={{ x: 4 }}
                  className="flex items-center justify-between p-4 rounded-xl border border-gray-200 dark:border-surface-border bg-white dark:bg-surface-dark hover:border-accent/30 transition-all group"
                >
                  <div>
                    <div className="font-body font-medium text-sm text-gray-900 dark:text-white group-hover:text-accent transition-colors">
                      {cert.title}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-500 mt-0.5">{cert.issuer}</div>
                  </div>
                  {cert.url && (
                    <a href={cert.url} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition-colors">
                      <ExternalLink size={14} />
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Hackathons */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: 20 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.1 }} className="font-display font-semibold text-gray-900 dark:text-white mb-5 flex items-center gap-2"
            >
              <span className="text-xl">⚡</span> Hackathons
            </motion.h3>
            <div className="space-y-3">
              {HACKATHONS.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  whileHover={{ x: -4 }}
                  className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 dark:border-surface-border bg-white dark:bg-surface-dark hover:border-accent/30 transition-all"
                >
                  <div className="w-2 h-2 rounded-full bg-accent shrink-0" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{h}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
