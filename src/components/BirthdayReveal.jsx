import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import { birthdayMessage } from '../data/story';
import { Gift, Sparkles } from 'lucide-react';

const BirthdayReveal = () => {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        // Slight delay to simulate card opening
        setTimeout(() => setIsOpen(true), 500);

        // Launch confetti
        const duration = 15 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(() => {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
            });
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
            });
        }, 250);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="perspective-1000 w-full max-w-lg mx-auto min-h-screen flex items-center justify-center p-4">
            {/* Card Container */}
            <motion.div
                initial={{ rotateY: 90 }}
                animate={{ rotateY: 0 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="relative bg-[#fff9f0] w-full aspect-[4/5] rounded-lg shadow-2xl flex flex-col items-center justify-center text-center p-8 border-8 border-double border-yellow-600"
            >
                {/* Decorative Corner Flourishes */}
                <div className="absolute top-4 left-4 w-16 h-16 border-t-4 border-l-4 border-yellow-600 rounded-tl-3xl opacity-50"></div>
                <div className="absolute top-4 right-4 w-16 h-16 border-t-4 border-r-4 border-yellow-600 rounded-tr-3xl opacity-50"></div>
                <div className="absolute bottom-4 left-4 w-16 h-16 border-b-4 border-l-4 border-yellow-600 rounded-bl-3xl opacity-50"></div>
                <div className="absolute bottom-4 right-4 w-16 h-16 border-b-4 border-r-4 border-yellow-600 rounded-br-3xl opacity-50"></div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 1 }}
                >
                    <Sparkles className="w-12 h-12 text-yellow-500 mx-auto mb-4 animate-pulse" />

                    <h1 className="text-5xl md:text-6xl font-serif text-red-700 mb-6 drop-shadow-sm">
                        {birthdayMessage.header}
                    </h1>

                    <p className="text-xl md:text-2xl font-serif text-stone-700 italic mb-10 leading-relaxed px-4">
                        {birthdayMessage.subtext}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <motion.a
                            href={birthdayMessage.giftLink1}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05, boxShadow: "0px 5px 15px rgba(0,0,0,0.2)" }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-800 text-white px-8 py-3 rounded-full font-serif text-lg shadow-md transition-all border border-red-900 w-full sm:w-auto justify-center"
                        >
                            <Gift className="w-5 h-5" />
                            <span className="tracking-wide">{birthdayMessage.giftText1}</span>
                        </motion.a>

                        <motion.a
                            href={birthdayMessage.giftLink2}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05, boxShadow: "0px 5px 15px rgba(0,0,0,0.2)" }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-800 text-white px-8 py-3 rounded-full font-serif text-lg shadow-md transition-all border border-red-900 w-full sm:w-auto justify-center"
                        >
                            <Gift className="w-5 h-5" />
                            <span className="tracking-wide">{birthdayMessage.giftText2}</span>
                        </motion.a>
                    </div>


                </motion.div>
            </motion.div>
        </div>
    );
};

export default BirthdayReveal;
