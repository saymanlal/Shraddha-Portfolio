import { useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { damping: 25, stiffness: 120 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  const textX = useTransform(x, [0, 1], [-20, 20]);
  const textY = useTransform(y, [0, 1], [-20, 20]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      mouseX.set((e.clientX - rect.left) / rect.width);
      mouseY.set((e.clientY - rect.top) / rect.height);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const letterVariants = {
    initial: { opacity: 0, y: 60, filter: 'blur(6px)' },
    animate: (i: number) => ({
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.5,
        delay: i * 0.045,
      },
    }),
  };

  const introText = "Hi, I'm";
  const nameText = "Shraddha Yadav";
  const roleText = "CSE Student";

  const renderText = (text: string, offset = 0) =>
    text.split('').map((letter, i) => (
      <motion.span
        key={i}
        custom={i + offset}
        initial="initial"
        animate="animate"
        variants={letterVariants}
        className="inline-block"
      >
        {letter === ' ' ? '\u00A0' : letter}
      </motion.span>
    ));

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden"
    >
      {/* background grid */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(currentColor 1px, transparent 1px),
              linear-gradient(90deg, currentColor 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <motion.div
        style={{ x: textX, y: textY }}
        className="relative z-10 text-center"
      >
        {/* Hi, I'm */}
        <div className="overflow-hidden mb-3">
          <div className="text-2xl md:text-4xl font-medium text-muted-foreground">
            {renderText(introText)}
          </div>
        </div>

        {/* Name (force single line) */}
        <h1 className="overflow-hidden font-bold tracking-tight whitespace-nowrap text-[11vw] md:text-[6rem] leading-none">
          {renderText(nameText, introText.length)}
        </h1>

        {/* Role */}
        <div className="overflow-hidden mt-2">
          <div className="text-sm md:text-lg text-muted-foreground tracking-widest uppercase font-light">
            {renderText(roleText, introText.length + nameText.length)}
          </div>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.8, y: 0 }}
          transition={{ delay: 1.1 }}
          className="mt-6 text-sm md:text-base max-w-sm mx-auto text-muted-foreground italic"
        >
          Focused on learning what matters and growing with purpose.
        </motion.p>
      </motion.div>

      {/* Scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.2 }}
          className="flex flex-col items-center text-xs text-muted-foreground"
        >
          <span>SCROLL</span>
          <div className="w-px h-10 bg-gradient-to-b from-foreground to-transparent mt-2" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;