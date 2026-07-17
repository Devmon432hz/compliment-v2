import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "../Button";
import { MoveRight } from "lucide-react";

const Card = ({ text, isOpen, onClick, index }) => {
    const gradients = [
        'from-pink-300 to-rose-300',
        'from-purple-300 to-indigo-300',
        'from-purple-300 to-pink-300'
    ];
    
    return (
        <div
            className="relative w-40 h-48 cursor-pointer"
            onClick={onClick}
        >
            <motion.div
                className="w-full h-full relative"
                animate={{ rotateY: isOpen ? 180 : 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                style={{ transformStyle: "preserve-3d" }}
            >
                {/* Front */}
                <div
                    className={`absolute inset-0 bg-gradient-to-br ${gradients[index]} flex items-center justify-center text-white font-semibold rounded-2xl shadow-2xl`}
                    style={{ backfaceVisibility: "hidden" }}
                >
                    <div className="text-center">
                        <p className="text-4xl mb-2">🎁</p>
                        <p className="text-sm">Tap to open</p>
                    </div>
                </div>

                {/* Back */}
                <div
                    className="absolute inset-0 bg-gradient-to-br from-white to-pink-50 p-4 shadow-2xl flex items-center justify-center text-center border-2 border-pink-200 rounded-2xl"
                    style={{
                        transform: "rotateY(180deg)",
                        backfaceVisibility: "hidden",
                    }}
                >
                    <p className="text-sm text-gray-800 font-medium leading-relaxed">
                        {text}
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default function ComplimentsScreen({ onNext }) {

    // 🔥 store multiple open cards
    const [openCards, setOpenCards] = useState([]);

    const compliments = [
        "24 looks amazing on you! Wishing you a year filled with endless adventures, genuine connections, and moments that make your heart smile.",
        "You're not just a year older, you're a year wiser, stronger, and more beautiful than ever. Enjoy every second of this special day!",
        "Here's to celebrating YOU and the incredible woman you've become. May this year bring you love, laughter, and all your dreams coming true!"
    ];

    const handleOpen = (index) => {
        // if not already open → open it
        if (!openCards.includes(index)) {
            setOpenCards([...openCards, index]);
        }
    };

    return (
        <motion.div
            className="flex flex-col items-center justify-center w-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            <h2 className="text-5xl md:text-6xl font-dancing font-semibold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent mb-12 text-center">
                Birthday Wishes for You
            </h2>

            {/* All cards visible immediately */}
            <div className="flex gap-6 flex-wrap justify-center">
                {compliments.map((text, index) => (
                    <Card
                        key={index}
                        index={index}
                        text={text}
                        isOpen={openCards.includes(index)}
                        onClick={() => handleOpen(index)}
                    />
                ))}
            </div>

            <Button
                onClick={onNext}
                className="mt-8"
            >
                Special message <MoveRight size={18} className="mt-0.5" />
            </Button>
        </motion.div>
    );
}
