'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const noButtonRef = useRef<HTMLButtonElement>(null);

  const moveNoButton = () => {
    if (!noButtonRef.current) return;

    const button = noButtonRef.current;
    const buttonRect = button.getBoundingClientRect();

    const maxX = window.innerWidth - buttonRect.width - 20;
    const maxY = window.innerHeight - buttonRect.height - 20;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    setNoButtonPosition({ x: randomX, y: randomY });
  };

  const handleYesClick = () => {
    router.push('/yes');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-200 via-pink-300 to-red-300 p-4">
      <div className="text-center space-y-12 animate-fadeIn">
        <h1 className="text-5xl md:text-7xl font-bold text-red-600 drop-shadow-lg animate-float">
          Will You Be My Valentine?
        </h1>

        <div className="flex gap-8 items-center justify-center relative">
          <button
            onClick={handleYesClick}
            className="px-12 py-6 text-2xl font-bold text-white bg-red-500 rounded-full
                     hover:bg-red-600 hover:scale-110 active:scale-95
                     transition-all duration-300 shadow-2xl
                     hover:shadow-red-500/50"
          >
            Yes
          </button>

          <button
            ref={noButtonRef}
            onMouseEnter={moveNoButton}
            onTouchStart={moveNoButton}
            style={{
              position: noButtonPosition.x === 0 && noButtonPosition.y === 0 ? 'relative' : 'fixed',
              left: noButtonPosition.x === 0 && noButtonPosition.y === 0 ? 'auto' : `${noButtonPosition.x}px`,
              top: noButtonPosition.x === 0 && noButtonPosition.y === 0 ? 'auto' : `${noButtonPosition.y}px`,
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
            className="px-12 py-6 text-2xl font-bold text-white bg-gray-500 rounded-full
                     shadow-2xl cursor-pointer z-10"
          >
            No
          </button>
        </div>

        <p className="text-xl text-red-700 font-medium">
          Choose wisely... if you can!
        </p>
      </div>
    </div>
  );
}
