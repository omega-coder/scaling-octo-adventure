'use client';

import { useEffect } from 'react';
import confetti from 'canvas-confetti';

export default function YesPage() {
  useEffect(() => {
    const duration = 5000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: NodeJS.Timeout = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#ff0000', '#ff69b4', '#ff1493', '#ffb6c1'],
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#ff0000', '#ff69b4', '#ff1493', '#ffb6c1'],
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-red-400 via-pink-400 to-purple-400 overflow-hidden relative">
      {/* Floating Hearts */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute text-6xl opacity-80 animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${3 + Math.random() * 2}s`,
          }}
        >
          ❤️
        </div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 text-center space-y-8 animate-fadeIn px-4">
        <h1 className="text-7xl md:text-9xl font-bold text-white drop-shadow-2xl">
          I Love You
        </h1>

        <div className="text-8xl md:text-9xl animate-float">
          ❤️
        </div>

        <p className="text-3xl md:text-4xl font-semibold text-white drop-shadow-lg">
          You made the right choice!
        </p>

        <button
          onClick={() => window.location.href = '/'}
          className="mt-8 px-8 py-4 text-xl font-bold text-red-500 bg-white rounded-full
                   hover:bg-gray-100 hover:scale-110 active:scale-95
                   transition-all duration-300 shadow-2xl"
        >
          Ask Again
        </button>
      </div>

      {/* Additional floating hearts with different sizes */}
      {[...Array(15)].map((_, i) => (
        <div
          key={`small-${i}`}
          className="absolute text-3xl opacity-60 animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 3}s`,
          }}
        >
          💕
        </div>
      ))}
    </div>
  );
}
