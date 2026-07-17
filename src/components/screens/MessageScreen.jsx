import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { useState } from "react";
import { Button } from "../Button";

export default function MessageScreen({ onNext }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div
            className="flex flex-col items-center justify-center p-6"
        >
            {!isOpen ? (
                <motion.button
                    onClick={() => setIsOpen(true)}
                    className="group relative cursor-pointer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    layoutId="envelope"
                >
                    <motion.div 
                        className="w-72 h-48 bg-gradient-to-br from-pink-200 to-purple-200 rounded-2xl shadow-2xl flex items-center justify-center relative overflow-hidden"
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <div className="absolute inset-0 border-t-100 border-r-144 border-l-144 border-t-pink-300/50 border-r-transparent border-l-transparent" />
                        <div className="absolute bottom-0 w-full h-1/2 bg-pink-300/30" />
                        <div className="bg-white/80 backdrop-blur-md shadow-lg rounded-full p-4 relative">
                            <Mail className="text-pink-500 w-12 h-12" />
                        </div>
                    </motion.div>
                    <p className="mt-6 text-pink-500/70 text-sm font-medium text-center animate-bounce">Tap to read your special message</p>
                </motion.button>
            ) : (
                <motion.div
                    className="w-full h-full max-w-lg bg-gradient-to-br from-white via-pink-50 to-purple-50 backdrop-blur-sm p-8 md:p-12 rounded-2xl relative shadow-2xl border border-pink-100"
                    initial={{ scale: 0.8, opacity: 0, y: 50 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >

                    <h3 className="font-dancing text-4xl font-semibold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent mb-6">For my special girl,</h3>

                    <div className="text-gray-700 leading-relaxed space-y-3 max-h-67 overflow-auto">
                        <p>
                            24 looks absolutely stunning on you! Today is all about celebrating YOU – the incredible woman, the loyal friend, the person who makes everyone around you feel seen and valued.
                        </p>
                        <p>
                            You have this amazing ability to light up any room with your smile and bring joy to everyone you meet. Your strength, your kindness, and your beautiful heart inspire me every day.
                        </p>
                        <p>
                            I hope this birthday is as magical as you are. May it be filled with love, laughter, and all the happiness your incredible soul deserves.
                        </p>
                        <p className="pt-2 font-semibold text-purple-600">Happy 24th Birthday! 💜🎂✨</p>
                    </div>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}>
                        <Button onClick={onNext} className="mx-auto mt-8">
                            One last thing ✨
                        </Button>
                    </motion.div>
                </motion.div>
            )}
        </motion.div>
    );
};
