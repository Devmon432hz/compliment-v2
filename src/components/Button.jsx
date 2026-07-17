import { motion, } from 'framer-motion';

export function Button({ onClick, children, className = "" }) {
    return (
        <motion.button
            whileHover={{ scale: 1.02, }}
            whileTap={{ scale: 0.97 }}
            onClick={onClick}
            className={`px-8 py-3 bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 text-white rounded-full font-medium tracking-wide drop-shadow-2xl shadow-xl hover:shadow-pink-400/50 shadow-pink-200 transition-all duration-300 flex items-center gap-2 will-change-transform ${className}`}
        >
            {children}
        </motion.button>
    )
}
