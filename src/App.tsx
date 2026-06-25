import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import WhatIDo from './components/WhatIDo';
import MyWork from './components/MyWork';
import Process from './components/Process';
import Tools from './components/Tools';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isContactModalOpen, setContactModalOpen] = useState(false);

  // Smooth scroll to section with sticky header offset
  const handleScrollTo = (sectionId: string) => {
    // Special action for Contact modal trigger if needed, or simply scroll to the section
    if (sectionId === 'contact-modal') {
      setContactModalOpen(true);
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  // Set active section in header based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'services', 'portfolio', 'process', 'about', 'contact'];
      const scrollPosition = window.scrollY + 120; // offset for detection

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial call
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-gray-900 selection:bg-violet-100 selection:text-violet-900">
      
      {/* Navigation Header */}
      <Header
        onScrollTo={handleScrollTo}
        activeSection={activeSection}
      />

      {/* Main Sections */}
      <main>
        {/* Hero Banner Section */}
        <Hero onScrollTo={handleScrollTo} />

        {/* The Problem Section */}
        <Problem />

        {/* Capabilities & What I Do Section */}
        <WhatIDo />

        {/* Client Works & Case Portfolio Section */}
        <MyWork />

        {/* My Work Process Section */}
        <Process />

        {/* Technical Integrations & Tools Section */}
        <Tools />
      </main>

      {/* Footer and Interactive Lead Capture Section */}
      <Footer
        onScrollTo={handleScrollTo}
        isContactModalOpen={isContactModalOpen}
        setContactModalOpen={setContactModalOpen}
      />

    </div>
  );
}
