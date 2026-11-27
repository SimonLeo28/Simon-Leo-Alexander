import SEO from '../components/common/SEO';
import Hero from '../components/sections/Hero';

export default function Home() {
  return (
    <>
      <SEO
        title="Simon Leo Alexander | Senior Full Stack Developer & AI Engineer Portfolio"
        description="Explore the portfolio of Simon Leo Alexander — Full Stack Developer & AI Engineer specializing in React, Node.js, Python, Computer Vision, PyTorch, and scalable cloud applications."
        canonical="https://simonleoalexander.dev/"
      />
      <Hero />
    </>
  );
}
