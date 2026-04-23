import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const AboutSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const mainLines = [
    "Aspiring Data Analyst",
    "focused on understanding data",
    "and turning it into clear,",
    "meaningful insights.",
  ];
  
  const philosophyLines = [
    "I sing with soothing vocals.",
    "Discipline and focus built through sports.",
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const lineVariants = {
    hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    },
  };

  const HoverLetter = ({ letter, delay }: { letter: string; delay: number }) => {
    if (letter === ' ') return <span>&nbsp;</span>;
    
    return (
      <motion.span
        className="inline-block transition-all duration-200 hover:font-bold cursor-default"
        whileHover={{ scale: 1.1 }}
      >
        {letter}
      </motion.span>
    );
  };

  return (
    <section
      ref={containerRef}
      id="about"
      className="min-h-screen flex items-center justify-center py-20 px-6 md:px-12"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="text-xs tracking-[0.3em] text-muted-foreground font-body">
            001 / ABOUT
          </span>
        </motion.div>

        {/* Main Text */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-1"
        >
          {mainLines.map((line, lineIndex) => (
            <motion.div
              key={lineIndex}
              variants={lineVariants}
              className="text-3xl md:text-5xl lg:text-6xl font-display tracking-tight leading-[1.1]"
            >
              {line.split('').map((letter, letterIndex) => (
                <HoverLetter
                  key={letterIndex}
                  letter={letter}
                  delay={lineIndex * 0.1 + letterIndex * 0.01}
                />
              ))}
            </motion.div>
          ))}
        </motion.div>

        {/* Philosophy Lines - visually separated */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-1 mt-12"
        >
          {philosophyLines.map((line, lineIndex) => (
            <motion.div
              key={lineIndex}
              variants={lineVariants}
              className="text-2xl md:text-4xl lg:text-5xl font-display tracking-tight leading-[1.1] text-muted-foreground"
            >
              {line.split('').map((letter, letterIndex) => (
                <HoverLetter
                  key={letterIndex}
                  letter={letter}
                  delay={(lineIndex + mainLines.length) * 0.1 + letterIndex * 0.01}
                />
              ))}
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div className="space-y-2">
            <span className="text-xs tracking-widest text-muted-foreground">FOCUS</span>
            <p className="text-sm font-body">Data Science, UI/UX, Creative Technology</p>
          </div>
          <div className="space-y-2">
            <span className="text-xs tracking-widest text-muted-foreground">LOCATION</span>
            <p className="text-sm font-body">Based in Jabalpur</p>
          </div>
          <div className="space-y-2">
            <span className="text-xs tracking-widest text-muted-foreground">STATUS</span>
            <p className="text-sm font-body flex items-center gap-2">
              <span className="w-2 h-2 bg-foreground rounded-full animate-pulse-subtle" />
              Open to Opportunities
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
