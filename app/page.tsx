"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import Confetti from "react-confetti";

export default function Home() {
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowDimensions, setWindowDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateDimensions = () => {
      setWindowDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const handleBirthdayClick = () => {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 5000); // Stop confetti after 5 seconds
  };

  return (
    <div className="font-sans flex items-center justify-center min-h-screen bg-sky-400">
      {showConfetti && (
        <Confetti
          width={windowDimensions.width}
          height={windowDimensions.height}
          recycle={false}
          numberOfPieces={200}
          gravity={0.3}
        />
      )}
      <div className="flex items-center justify-center">
        <button
          onClick={handleBirthdayClick}
          className="rounded-full border border-solid border-transparent transition-all duration-300 flex items-center justify-center bg-gradient-to-r from-pink-500 to-purple-600 text-white gap-2 hover:from-pink-600 hover:to-purple-700 hover:scale-105 font-bold text-lg sm:text-xl h-12 sm:h-14 px-6 sm:px-8 shadow-lg hover:shadow-xl"
        >
          🎉 Hunter's Birthday! 🎂
        </button>
      </div>
    </div>
  );
}
