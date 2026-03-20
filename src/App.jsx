import React, { useState } from 'react';
import StoryFlow from './components/StoryFlow';
import BirthdayReveal from './components/BirthdayReveal';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const [showReveal, setShowReveal] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white font-sans antialiased selection:bg-pink-500 selection:text-white">
      <AnimatePresence mode="wait">
        {!showReveal ? (
          <motion.div
            key="story"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <StoryFlow onComplete={() => setShowReveal(true)} />
          </motion.div>
        ) : (
          <motion.div
            key="reveal"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }} // Slight delay for dramatic effect
            className="absolute inset-0"
          >
            <BirthdayReveal />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
