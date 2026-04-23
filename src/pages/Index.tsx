import { useState, useEffect } from 'react';
import { Helmet } from "react-helmet-async";

import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import ProjectsSection from '@/components/ProjectsSection';
import GallerySection from '@/components/GallerySection';
import QuotesSection from '@/components/QuotesSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import FilmGrain from '@/components/FilmGrain';

const Index = () => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setIsDark(false);
      document.documentElement.classList.add('light');
    }
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (isDark) {
      document.documentElement.classList.add('light');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    }
  };

  return (
    <>
      {/* SEO META */}
      <Helmet>
        <title>Shraddha Yadav | Portfolio</title>

        <meta
          name="description"
          content="Shraddha Yadav is an aspiring Data Analyst focused on turning data into clear, meaningful insights. Explore projects, skills, and work."
        />

        <meta
          name="keywords"
          content="Shraddha Yadav, Data Analyst, Portfolio, Data Analysis, Shraddha Jabalpur, Shraddha Yadav Jabalpur, Shraddha jbp"
        />

        {/* Open Graph */}
        <meta
          property="og:title"
          content="Shraddha Yadav | Portfolio"
        />
        <meta
          property="og:description"
          content="Explore projects and skills of Shraddha Yadav, an aspiring Data Analyst."
        />
        <meta property="og:type" content="website" />

        {/* Twitter */}
        <meta
          name="twitter:title"
          content="Shraddha Yadav Portfolio"
        />
        <meta
          name="twitter:description"
          content="Aspiring Data Analyst portfolio"
        />
      </Helmet>

      <div className="relative">
        {/* Effects */}
        <FilmGrain />
        <ScrollProgress />

        {/* Navigation */}
        <Navigation onThemeToggle={toggleTheme} isDark={isDark} />

        {/* Sections */}
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <GallerySection />
          <QuotesSection />
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
};

export default Index;