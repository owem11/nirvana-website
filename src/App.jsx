import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Features from './components/Features.jsx';
import NotchShowcase from './components/NotchShowcase.jsx';
import Download from './components/Download.jsx';
import Footer from './components/Footer.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero staggered upward entrance on load
      gsap.from('.hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        stagger: 0.08,
        clearProps: 'transform,opacity',
      });

      // Subtle section heading reveals
      gsap.utils.toArray('.reveal-heading').forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // Subtle feature & notch card reveals
      gsap.utils.toArray('.feature-card').forEach((card, index) => {
        gsap.from(card, {
          y: 26,
          opacity: 0,
          duration: 0.68,
          delay: (index % 2) * 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-white text-[#0A0A0A]">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <NotchShowcase />
        <Download />
      </main>
      <Footer />
    </div>
  );
}
