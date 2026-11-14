import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { Brain, Globe, Music, Trophy } from 'lucide-react';
import TiltCard from '../effects/TiltCard';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' },
  }),
};

const HIGHLIGHTS = [
  { icon: Brain, label: 'AI Researcher', desc: 'Computer Vision & Agentic AI' },
  { icon: Globe, label: 'Full Stack Dev', desc: 'MERN + Python ecosystems' },
  { icon: Trophy, label: 'Hackathons', desc: '5+ national-level events' },
  { icon: Music, label: 'Musician', desc: 'Guitarist & keyboard player' },
];

export default function About() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="about" className="py-24 bg-gray-50 dark:bg-surface-card relative overflow-hidden">
      <div className="orb w-80 h-80 bg-accent/5 -top-20 -right-20" />

      <div className="section-wrapper" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <motion.div
              variants={fadeUp} custom={0} initial="hidden" animate={isInView ? 'visible' : 'hidden'}
              className="flex items-center gap-3 mb-4"
            >
              <div className="h-px w-8 bg-accent" />
              <span className="font-mono text-sm text-accent tracking-wider uppercase">About Me</span>
            </motion.div>

            <motion.h2
              variants={fadeUp} custom={1} initial="hidden" animate={isInView ? 'visible' : 'hidden'}
              className="font-display text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight"
            >
              Crafting intelligent<br />
              <span className="gradient-text">systems that think</span>
            </motion.h2>

            {[
              `I'm Simon Leo Alexander, a 3rd-year Information Technology student at Amruta Institute of Engineering (VTU) with a CGPA of 8.9. I'm passionate about building AI-powered applications and scalable web platforms.`,
              `Currently interning at Saatvik Solutions where I develop real-time computer vision and object detection systems using YOLO, TensorRT, and OpenCV for industrial applications.`,
              `Beyond code, I'm an IEEE Webmaster, Rotaract Club member, and have organized national-level hackathons. I also play guitar and keyboard.`,
            ].map((text, i) => (
              <motion.p
                key={i}
                variants={fadeUp} custom={2 + i} initial="hidden" animate={isInView ? 'visible' : 'hidden'}
                className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4"
              >
                {text}
              </motion.p>
            ))}

            <motion.div
              variants={fadeUp} custom={5} initial="hidden" animate={isInView ? 'visible' : 'hidden'}
              className="flex flex-wrap gap-3 mt-6"
            >
              <a href="https://github.com/SimonLeo28" target="_blank" rel="noopener noreferrer" className="btn-ghost">
                GitHub
              </a>
            </motion.div>
          </div>

          {/* Right: Highlight cards */}
          <div className="grid grid-cols-2 gap-4">
            {HIGHLIGHTS.map(({ icon: Icon, label, desc }, i) => (
              <motion.div
                key={label}
                variants={fadeUp} custom={i} initial="hidden" animate={isInView ? 'visible' : 'hidden'}
              >
                <TiltCard maxTilt={8} className="h-full">
                  <div className="p-5 rounded-2xl glass border border-gray-200 dark:border-surface-border bg-white dark:bg-surface-dark group cursor-default h-full flex flex-col justify-between shadow-md hover:border-accent/40 transition-colors">
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-3 group-hover:bg-accent/20 transition-colors">
                        <Icon size={18} className="text-accent" />
                      </div>
                      <div className="font-display font-semibold text-gray-900 dark:text-white text-sm mb-1">{label}</div>
                    </div>
                    <div className="font-body text-xs text-gray-500 dark:text-gray-400 mt-2">{desc}</div>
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
