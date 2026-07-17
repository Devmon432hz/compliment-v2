import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function IntroScreen({ onNext }) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center relative text-center"
    >
      {/* Decorative elements */}
      <motion.div 
        className="absolute top-10 left-10 text-4xl"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        🎂
      </motion.div>
      <motion.div 
        className="absolute top-20 right-16 text-3xl"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        ✨
      </motion.div>
      <motion.div 
        className="absolute bottom-32 left-16 text-4xl"
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        🎉
      </motion.div>

      <motion.div className="mb-4">
        <h1 className="text-5xl md:text-6xl font-dancing font-semibold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent tracking-wide">
          Happy 24th Birthday! 
        </h1>
      </motion.div>

      <motion.p className="text-lg text-purple-600/80 font-medium mb-8">
        A Special Celebration Just For You
      </motion.p>

      <motion.button
        onClick={onNext}
        className="relative group will-change-transform"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-pink-300 to-purple-300 rounded-full blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative w-36 h-36 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full shadow-2xl flex items-center justify-center border-4 border-pink-200">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Sparkles className="w-16 h-16 text-purple-500" />
          </motion.div>
        </div>
      </motion.button>
      <p className="text-purple-500/70 text-sm font-medium tracking-wide mt-6 animate-bounce">
        Tap to open
      </p>

    </motion.div>
  );
};
