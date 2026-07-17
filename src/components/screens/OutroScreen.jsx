
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Confetti from '@/components/Confetti';

export default function OutroScreen() {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setShowConfetti(true);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-6 text-center relative">
      <Confetti trigger={showConfetti} />
      
      {/* Decorative cake */}
      <motion.div 
        className="mb-8 text-8xl"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        🎂
      </motion.div>

      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl md:text-6xl font-dancing font-semibold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent mb-4">
          Make A Wish! 
        </h1>
      </motion.div>

      <motion.p 
        className="text-xl text-purple-600 font-medium mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        You deserve every beautiful thing coming your way
      </motion.p>

      <motion.div 
        className="text-2xl space-y-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        <p className="text-purple-500/80">Wishing you a year filled with</p>
        <p className="text-pink-500 font-semibold">✨ Magic ✨ Joy ✨ Success ✨</p>
        <p className="text-purple-600 font-dancing text-2xl mt-6">Happy 24th Birthday! 💜🎉</p>
      </motion.div>
    </div>
  );
};
