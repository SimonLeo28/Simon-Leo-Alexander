import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Play, Pause, FileText, Download, X, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import testVideo from '../assets/test.mp4';
import testPdf from '../assets/test.pdf';

export default function VideoAnalyticsTest() {
  const [isPdfOpen, setIsPdfOpen] = useState(false);
  const [pdfScrollPercent, setPdfScrollPercent] = useState(0);
  const [pagesScrolled, setPagesScrolled] = useState(1);
  const pdfScrollRef = useRef(null);
  const trackedMilestones = useRef(new Set());
  const visitedPages = useRef(new Set([1]));

  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  const togglePlay = () => {
    if (window.Tracker) {
      window.Tracker.track('TogglePlay Clicked', {
        refExists: !!videoRef.current,
        paused: videoRef.current ? videoRef.current.paused : null,
        timestamp: new Date().toISOString()
      });
    }
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().catch(err => {
        console.error("Error playing video:", err);
        if (window.Tracker) {
          window.Tracker.track('Video Play Error', {
            message: err.message,
            name: err.name,
            timestamp: new Date().toISOString()
          });
        }
      });
    } else {
      videoRef.current.pause();
    }
  };

  const handlePlayEvent = () => setIsPlaying(true);
  const handlePauseEvent = () => setIsPlaying(false);

  useEffect(() => {
    // Set the document title and meta description for SEO & analytics
    document.title = "AI Video Analytics & Computer Vision Demo | Simon Leo Alexander";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', 'Interactive Computer Vision and AI video analytics demonstration by Simon Leo Alexander.');
    }
    
    // If Tracker SDK is available, trigger pageview
    if (window.Tracker) {
      window.Tracker.track('Page View (SPA)', {
        page: 'Video Analytics Test',
        path: window.location.pathname,
        timestamp: new Date().toISOString()
      });
    }
  }, []);

  // Track scrolling inside the PDF modal container
  const handlePdfScroll = (e) => {
    const element = e.target;
    const scrollTop = element.scrollTop;
    const scrollHeight = element.scrollHeight - element.clientHeight;
    if (scrollHeight <= 0) return;

    const percent = Math.round((scrollTop / scrollHeight) * 100);
    setPdfScrollPercent(percent);

    // Track unique pages visited (test.pdf is 2 pages)
    const currentPage = percent < 50 ? 1 : 2;
    if (!visitedPages.current.has(currentPage)) {
      visitedPages.current.add(currentPage);
      setPagesScrolled(visitedPages.current.size);
    }

    // Track scroll milestones (25%, 50%, 75%, 100%)
    const milestones = [25, 50, 75, 100];
    milestones.forEach((milestone) => {
      if (percent >= milestone && !trackedMilestones.current.has(milestone)) {
        trackedMilestones.current.add(milestone);
        if (window.Tracker) {
          window.Tracker.track('PDF Scroll Milestone', {
            label: 'testing pdf',
            percent: milestone,
            pagesScrolled: visitedPages.current.size,
            totalPages: 2,
            timestamp: new Date().toISOString()
          });
        }
      }
    });
  };

  // Reset tracked milestones when opening PDF modal
  const openPdfModal = () => {
    trackedMilestones.current.clear();
    visitedPages.current = new Set([1]);
    setPdfScrollPercent(0);
    setPagesScrolled(1);
    setIsPdfOpen(true);
    
    if (window.Tracker) {
      window.Tracker.track('PDF Open', {
        label: 'testing pdf',
        totalPages: 2,
        timestamp: new Date().toISOString()
      });
    }
  };

  const closePdfModal = () => {
    setIsPdfOpen(false);
    if (window.Tracker) {
      window.Tracker.track('PDF Close', {
        label: 'testing pdf',
        finalScrollPercent: pdfScrollPercent,
        pagesScrolled: pagesScrolled,
        totalPages: 2,
        timestamp: new Date().toISOString()
      });
    }
  };

  return (
    <section className="relative min-h-screen pt-28 pb-20 bg-white dark:bg-surface-dark overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* Glow orbs */}
      <div className="orb w-96 h-96 bg-accent/15 top-20 -left-20 animate-pulse-slow" />
      <div className="orb w-80 h-80 bg-blue-500/10 bottom-20 right-10 animate-float" style={{ animationDelay: '1.5s' }} />

      <div className="section-wrapper relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-accent dark:hover:text-accent transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Portfolio
          </Link>
        </motion.div>

        {/* Title */}
        <div className="mb-12 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="flex items-center justify-center lg:justify-start gap-2 mb-4"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-mono text-accent tracking-widest uppercase">Analytics Sandbox</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-display text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4"
          >
            Video Analytics Test
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-gray-600 dark:text-gray-400 max-w-2xl text-sm md:text-base"
          >
            A dedicated sandbox environment to test telemetry capture for multimedia components.
            Interact with the embedded video player and document viewer below to generate analytic events.
          </motion.p>
        </div>

        {/* Content Layout */}
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left Column: Video */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="glass-card p-6 rounded-2xl border border-gray-200/50 dark:border-surface-border bg-white/50 dark:bg-surface-card/50 backdrop-blur-md"
          >
            <div className="flex items-center gap-3 mb-4">
              <button
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause video" : "Play video"}
                className="w-8 h-8 rounded-lg bg-accent/10 hover:bg-accent/20 flex items-center justify-center text-accent transition-colors cursor-pointer"
              >
                {isPlaying ? <Pause size={16} /> : <Play size={16} />}
              </button>
              <h2 className="font-display font-bold text-lg text-gray-900 dark:text-white">
                testing video
              </h2>
            </div>

            <div className="relative rounded-xl overflow-hidden bg-black shadow-lg border border-gray-200/25 dark:border-surface-border/25">
              <video
                ref={videoRef}
                id="testing-video"
                data-track-title="testing video"
                src={testVideo}
                controls
                preload="auto"
                playsInline
                className="w-full h-auto max-h-[360px] block"
                onPlay={handlePlayEvent}
                onPause={handlePauseEvent}
              >
                Your browser does not support the video tag.
              </video>
            </div>
            
            <p className="mt-4 text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              This video runs locally within the site. Play, pause, or seek to generate media event updates in real time.
            </p>
          </motion.div>

          {/* Right Column: PDF Preview Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="glass-card p-6 rounded-2xl border border-gray-200/50 dark:border-surface-border bg-white/50 dark:bg-surface-card/50 backdrop-blur-md"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                  <FileText size={16} />
                </div>
                <h2 className="font-display font-bold text-lg text-gray-900 dark:text-white">
                  testing pdf
                </h2>
              </div>
            </div>

            {/* Simulated Interactive Doc Preview that opens modal */}
            <div 
              onClick={openPdfModal}
              className="group relative cursor-pointer rounded-xl overflow-hidden bg-gray-100 dark:bg-surface-dark shadow-md border border-gray-250 dark:border-surface-border/40 hover:border-accent/40 transition-all py-12 px-6 flex flex-col items-center justify-center text-center gap-3"
            >
              <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Eye size={24} />
              </div>
              <div>
                <p className="font-semibold text-gray-800 dark:text-gray-200 text-sm">test.pdf</p>
                <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-1">Click to open and view document in overlay</p>
              </div>
            </div>

            <p className="mt-4 text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Interact with the preview above to view the PDF in the immersive same-site document reader.
            </p>
          </motion.div>
        </div>
      </div>

      {/* IMMERSIVE SAME-SITE DOCUMENT VIEWER (MODAL OVERLAY) */}
      <AnimatePresence>
        {isPdfOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-4xl h-[85vh] rounded-2xl bg-white dark:bg-surface-card border border-gray-200 dark:border-surface-border overflow-hidden flex flex-col shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-surface-border/60">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-accent/10 text-accent flex items-center justify-center">
                    <FileText size={14} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-gray-900 dark:text-white">testing pdf</h3>
                    <p className="text-[10px] text-gray-500">Document Reader Sandbox</p>
                  </div>
                </div>
                
                {/* Actions */}
                <div className="flex items-center gap-4">
                  {/* Close button */}
                  <button
                    onClick={closePdfModal}
                    className="p-1.5 rounded-full hover:bg-gray-150 dark:hover:bg-surface-border/40 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Scrollable Container hosting the PDF */}
              <div 
                ref={pdfScrollRef}
                onScroll={handlePdfScroll}
                className="flex-1 overflow-y-auto p-6 bg-gray-50 dark:bg-surface-dark/40"
              >
                <div className="max-w-3xl mx-auto rounded-xl shadow-lg bg-white overflow-hidden border border-gray-200/60">
                  {/* Height of iframe set very large so scroll events propagate to the scrollable container wrapper */}
                  <iframe
                    src={`${testPdf}#toolbar=0&navpanes=0&statusbar=0`}
                    title="testing pdf"
                    className="w-full h-[1600px] border-0 block"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
