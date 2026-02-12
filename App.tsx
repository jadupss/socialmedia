
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WorkGallery } from './components/WorkGallery';
import { Services } from './components/Services';
import { AIStudio } from './components/AIStudio';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [cursorActive, setCursorActive] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  const handleCursorEnter = () => setCursorActive(true);
  const handleCursorLeave = () => setCursorActive(false);

  return (
    <div className="relative min-h-screen selection:bg-[#D4FF3F] selection:text-black">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#D4FF3F] z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Custom Cursor */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-[#D4FF3F] pointer-events-none z-[9999] mix-blend-difference hidden md:block"
        animate={{
          x: cursorPos.x - 16,
          y: cursorPos.y - 16,
          scale: cursorActive ? 2.5 : 1,
          backgroundColor: cursorActive ? '#D4FF3F' : 'transparent',
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
      />

      <Navbar />

      <main>
        <Hero />
        <WorkGallery onHoverEnter={handleCursorEnter} onHoverLeave={handleCursorLeave} />
        <Services />
        <AIStudio />
      </main>

      <Footer />
    </div>
  );
};

export default App;
