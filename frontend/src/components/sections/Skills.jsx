import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { getSkills } from '../../services/api';
import TiltCard from '../effects/TiltCard';

// Fallback data if API unavailable
const FALLBACK_SKILLS = {
  'Languages': [{ name: 'Python', level: 90 }, { name: 'JavaScript', level: 85 }, { name: 'HTML5/CSS3', level: 90 }],
  'AI & ML': [{ name: 'OpenCV', level: 88 }, { name: 'YOLO', level: 85 }, { name: 'TensorRT', level: 80 }, { name: 'TensorFlow', level: 78 }, { name: 'Langflow', level: 82 }, { name: 'IBM Granite', level: 78 }],
  'Frontend': [{ name: 'React.js', level: 85 }, { name: 'Next.js', level: 78 }, { name: 'Tailwind CSS', level: 88 }],
  'Backend': [{ name: 'Flask', level: 85 }, { name: 'Node.js', level: 82 }, { name: 'Express.js', level: 82 }, { name: 'REST APIs', level: 88 }],
  'Databases': [{ name: 'MongoDB', level: 82 }, { name: 'PostgreSQL', level: 72 }],
  'Tools': [{ name: 'Git/GitHub', level: 88 }, { name: 'Electron.js', level: 75 }, { name: 'Vercel', level: 83 }],
};

const CATEGORY_COLORS = {
  'Languages': 'from-cyan-400 to-sky-500',
  'AI & ML': 'from-violet-400 to-purple-600',
  'Frontend': 'from-blue-400 to-indigo-500',
  'Backend': 'from-orange-400 to-amber-500',
  'Databases': 'from-teal-400 to-cyan-500',
  'Tools': 'from-fuchsia-400 to-purple-500',
};

function SkillBar({ name, level, animate }) {
  return (
    <div className="mb-3">
      <div className="flex justify-between items-center mb-1.5">
        <span className="font-body text-sm text-gray-700 dark:text-gray-300">{name}</span>
        <span className="font-mono text-xs text-accent">{level}%</span>
      </div>
      <div className="h-1.5 bg-gray-100 dark:bg-surface-border rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: animate ? `${level}%` : 0 }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.1 }}
          className="h-full bg-gradient-to-r from-accent to-blue-400 rounded-full"
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const { ref, isInView } = useScrollAnimation(0.1);
  const [skills, setSkills] = useState(FALLBACK_SKILLS);
  const [activeTab, setActiveTab] = useState('All');

  useEffect(() => {
    getSkills()
      .then(res => setSkills(res.data.data))
      .catch(() => { }); // use fallback
  }, []);

  const categories = ['All', ...Object.keys(skills)];
  const displayed = activeTab === 'All' ? skills : { [activeTab]: skills[activeTab] };

  return (
    <section id="skills" className="py-24 bg-white dark:bg-surface-dark relative overflow-hidden">
      <div className="orb w-96 h-96 bg-purple-500/5 bottom-0 left-0" />

      <div className="section-wrapper" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-accent" />
            <span className="font-mono text-sm text-accent tracking-wider uppercase">Expertise</span>
            <div className="h-px w-8 bg-accent" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
            A broad toolkit spanning AI/ML, full-stack web, and DevOps workflows.
          </p>
        </motion.div>

        {/* Tab filter */}
        <motion.div
          initial={{ opacity: 0, y: 10 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeTab === cat
                ? 'bg-accent text-surface-dark shadow-lg shadow-accent/25'
                : 'border border-gray-200 dark:border-surface-border text-gray-600 dark:text-gray-400 hover:border-accent/40 hover:text-accent'
                }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Skill cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(displayed).map(([category, catSkills], ci) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * ci, duration: 0.6 }}
              className="h-full"
            >
              <TiltCard maxTilt={5} className="h-full">
                <div className="p-6 rounded-2xl border border-gray-200 dark:border-surface-border bg-gray-50 dark:bg-surface-card h-full shadow-md hover:border-accent/40 transition-colors">
                  <div className="flex items-center gap-2 mb-5">
                    <div className={`w-2 h-5 rounded-full bg-gradient-to-b ${CATEGORY_COLORS[category] || 'from-accent to-blue-400'}`} />
                    <h3 className="font-display font-semibold text-gray-900 dark:text-white">{category}</h3>
                  </div>
                  {(catSkills || []).map((skill) => (
                    <SkillBar key={skill.name} name={skill.name} level={skill.level} animate={isInView} />
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
