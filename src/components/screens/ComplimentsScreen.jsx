import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "../Button";
import { MoveRight } from "lucide-react";

const Card = ({ text, isOpen, onClick }) => {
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
                    className="absolute inset-0 bg-purple-100 flex items-center justify-center text-purple-600 font-semibold rounded-xl shadow-xl"
                    style={{ backfaceVisibility: "hidden" }}
                >
                    Tap to open 🎁
                </div>

                {/* Back */}
                <div
                    className="absolute inset-0 bg-white p-4 shadow-xl flex items-center justify-center text-center border-2 border-purple-200 rounded-xl"
                    style={{
                        transform: "rotateY(180deg)",
                        backfaceVisibility: "hidden",
                    }}
                >
                    <p className="text-sm text-gray-700 font-medium leading-relaxed">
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
        "Wishing you a year filled with laughter, adventure, and all the happiness your heart can hold.",
        "You deserve every good thing coming your way. Happy Birthday to someone truly special.",
        "Thank you for bringing light and joy into the lives of everyone around you. Happy Birthday!"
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
            <h2 className="text-4xl md:text-5xl font-dancing font-semibold text-purple-500/85 mb-12 text-center">
                Birthday Wishes for You
            </h2>

            {/* All cards visible immediately */}
            <div className="flex gap-6 flex-wrap justify-center">
                {compliments.map((text, index) => (
                    <Card
                        key={index}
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
