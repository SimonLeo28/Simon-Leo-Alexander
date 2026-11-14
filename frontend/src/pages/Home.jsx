import SEO            from '../components/common/SEO';
import Hero           from '../components/sections/Hero';
import About          from '../components/sections/About';
import Skills         from '../components/sections/Skills';
import Experience     from '../components/sections/Experience';
import Projects       from '../components/sections/Projects';
import Certifications from '../components/sections/Certifications';
import Contact        from '../components/sections/Contact';

export default function Home() {
  return (
    <>
      <SEO
        title="Simon Leo Alexander | Senior Full Stack Developer & AI Engineer Portfolio"
        description="Explore the portfolio of Simon Leo Alexander — Full Stack Developer & AI Engineer specializing in React, Node.js, Python, Computer Vision (YOLOv8), PyTorch, and scalable cloud applications."
        canonical="https://simonleoalexander.dev/"
      />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Certifications />
      <Contact />
    </>
  );
}
