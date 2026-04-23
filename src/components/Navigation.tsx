import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, Moon, Sun, Volume2, VolumeX } from 'lucide-react';

interface NavigationProps {
  onThemeToggle: () => void;
  isDark: boolean;
}

const Navigation = ({ onThemeToggle, isDark }: NavigationProps) => {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Initialize audio
  useEffect(() => {
    audioRef.current = new Audio('/audio/background.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
        setIsMusicPlaying(false);
      } else {
        audioRef.current.play().catch(error => {
          console.error('Error playing audio:', error);
        });
        setIsMusicPlaying(true);
      }
    }
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6 flex justify-between items-center transition-all duration-500 ${
        scrolled ? 'bg-background/80 backdrop-blur-md' : ''
      }`}
    >
      {/* Logo / Name */}
      <motion.a
        href="#hero"
        className="font-display text-sm md:text-base tracking-widest uppercase transition-all duration-300 hover:font-bold"
        whileHover={{ scale: 1.02 }}
      >
        Portfolio
      </motion.a>

      {/* Right Icons */}
      <div className="flex items-center gap-6">
        {/* Music Toggle */}
        <motion.button
          onClick={toggleMusic}
          className="relative p-2 transition-all duration-300 hover:opacity-60"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label={isMusicPlaying ? 'Mute music' : 'Play music'}
        >
          <AnimatePresence mode="wait">
            {isMusicPlaying ? (
              <motion.div
                key="playing"
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.2 }}
              >
                <Volume2 size={18} strokeWidth={1.5} />
              </motion.div>
            ) : (
              <motion.div
                key="muted"
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.2 }}
              >
                <VolumeX size={18} strokeWidth={1.5} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
        

        {/* Theme Toggle */}
        <motion.button
          onClick={onThemeToggle}
          className="relative p-2 transition-all duration-300 hover:opacity-60"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <AnimatePresence mode="wait">
            {isDark ? (
              <motion.div
                key="dark"
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.2 }}
              >
                <Moon size={18} strokeWidth={1.5} />
              </motion.div>
            ) : (
              <motion.div
                key="light"
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.2 }}
              >
                <Sun size={18} strokeWidth={1.5} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.nav>
  );
};

export default Navigation;