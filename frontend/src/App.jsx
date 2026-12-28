import React from 'react';

// Component imports - organized by functionality
import Navbar from './components/Navbar';
import TechBackground from './components/TechBackground';

// Page sections
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Service from './components/Service';
import Projects from './components/Projects';
import Contact from './components/Contact';
import WhatsAppButton from './components/WhatsAppButton';

/**
 * App Component
 * @component
 */
function App() {
  return (
    <div className="relative overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-indigo-600 focus:text-white focus:rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300"
      >
        Skip to main content
      </a>

      {/* Fixed Navigation */}
      <Navbar />

      {/* Main Content - Ensure proper spacing for fixed navbar */}
      <main id="main-content" className="relative">
        <TechBackground>
          {/* Hero Section - Full Screen Landing */}
          <Hero />

          {/* About Section - Personal & Professional Info */}
          <About />

          {/* Experience & Education Section - Shown when published in Sanity */}
          <Experience />

          {/* Services Section - Skills & Expertise */}
          <Service />

          {/* Projects Section - Portfolio Showcase */}
          <Projects />

          {/* Contact Section - Communication & Social */}
          <Contact />
        </TechBackground>

        {/* Floating Social Actions */}
        <WhatsAppButton />
      </main>
    </div>
  );
}

export default App;
