import { useEffect } from 'react';

/**
 * Lightweight dynamic SEO manager for React SPA routes
 */
export default function SEO({
  title = 'Simon Leo Alexander | Senior Full Stack Developer & AI Engineer Portfolio',
  description = 'Simon Leo Alexander — Full Stack Developer & AI Engineer in Bengaluru. Expert in React, Node.js, Next.js, Python, Computer Vision (YOLOv8), PyTorch, LLMs, and high-performance intelligent web architectures.',
  canonical = 'https://simonleoalexander.dev/',
}) {
  useEffect(() => {
    // Update Title
    if (title) {
      document.title = title;
    }

    // Update Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && description) {
      metaDesc.setAttribute('content', description);
    }

    // Update Canonical
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (linkCanonical && canonical) {
      linkCanonical.setAttribute('href', canonical);
    }
  }, [title, description, canonical]);

  return null;
}

