import { useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { submitContact } from '../../services/api';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

const INFO = [
  { icon: Mail,    label: 'Email',    value: 'simon28.2004@gmail.com',      href: 'mailto:simon28.2004@gmail.com' },
  { icon: Phone,   label: 'Phone',    value: '+91 7892391803',               href: 'tel:+917892391803' },
  { icon: MapPin,  label: 'Location', value: 'Bengaluru, Karnataka, India',  href: null },
];

export default function Contact() {
  const { ref, isInView } = useScrollAnimation();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errMsg, setErrMsg] = useState('');

  const handleChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await submitContact(form);
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus('error');
      setErrMsg(err.response?.data?.message || 'Something went wrong. Try emailing directly.');
    }
  };

  const inputCls = 'w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-surface-border bg-white dark:bg-surface-dark text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600 focus:outline-none focus:border-accent/60 focus:ring-2 focus:ring-accent/10 transition-all text-sm';

  return (
    <section id="contact" className="py-24 bg-white dark:bg-surface-dark relative overflow-hidden">
      <div className="orb w-96 h-96 bg-accent/5 -bottom-20 -right-20" />
      <div className="orb w-64 h-64 bg-blue-500/5 top-20 left-10" />

      <div className="section-wrapper" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-accent" />
            <span className="font-mono text-sm text-accent tracking-wider uppercase">Let's Talk</span>
            <div className="h-px w-8 bg-accent" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
            Whether you have a project idea, internship opportunity, or just want to say hi — my inbox is open.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <div className="space-y-4 mb-8">
              {INFO.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 dark:border-surface-border bg-gray-50 dark:bg-surface-card">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                    <Icon size={16} className="text-accent" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-gray-500 dark:text-gray-500 uppercase tracking-wider">{label}</div>
                    {href
                      ? <a href={href} className="text-sm text-gray-900 dark:text-white hover:text-accent transition-colors">{value}</a>
                      : <div className="text-sm text-gray-900 dark:text-white">{value}</div>
                    }
                  </div>
                </div>
              ))}
            </div>

            {/* CTA card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-accent/10 to-blue-500/10 border border-accent/20">
              <div className="font-display font-semibold text-gray-900 dark:text-white mb-2">Open to opportunities</div>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                Actively looking for AI/ML internships, full-stack roles, and freelance projects.
                Let's build something great together.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            {status === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-8">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
                  <CheckCircle2 size={56} className="text-accent mx-auto mb-4" />
                </motion.div>
                <h3 className="font-display font-semibold text-xl text-gray-900 dark:text-white mb-2">Message Sent!</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">Thanks for reaching out. I'll respond within 24 hours.</p>
                <button onClick={() => setStatus('idle')} className="btn-ghost">Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-gray-500 dark:text-gray-500 uppercase tracking-wider mb-1.5">Name *</label>
                    <input name="name" value={form.name} onChange={handleChange} required placeholder="Your Name" className={inputCls} />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-gray-500 dark:text-gray-500 uppercase tracking-wider mb-1.5">Email *</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="you@example.com" className={inputCls} />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-mono text-gray-500 dark:text-gray-500 uppercase tracking-wider mb-1.5">Subject</label>
                  <input name="subject" value={form.subject} onChange={handleChange} placeholder="Project inquiry / Collaboration" className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-mono text-gray-500 dark:text-gray-500 uppercase tracking-wider mb-1.5">Message *</label>
                  <textarea name="message" value={form.message} onChange={handleChange} required placeholder="Tell me about your project..." rows={5} className={inputCls + ' resize-none'} />
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-2 text-sm text-red-500 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                    <AlertCircle size={14} /> {errMsg}
                  </div>
                )}

                <motion.button
                  type="submit"
                  disabled={status === 'loading'}
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full btn-primary justify-center py-3.5 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'loading'
                    ? <><Loader2 size={16} className="animate-spin" /> Sending…</>
                    : <><Send size={16} /> Send Message</>
                  }
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
