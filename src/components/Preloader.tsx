'use client';

import { useEffect, useState } from 'react';

export default function Preloader() {
  const [loading, setLoading] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const hasSeenPreloader = sessionStorage.getItem('hasSeenPreloader');

    if (!hasSeenPreloader) {
      setLoading(true);
      sessionStorage.setItem('hasSeenPreloader', 'true');

      const timer = setTimeout(() => {
        setFadeOut(true);
        setTimeout(() => setLoading(false), 500); // fade out before removing
      }, 2500);

      return () => clearTimeout(timer);
    }
  }, []);

  if (!loading) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black text-white transition-opacity duration-500 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="text-center">
        <h1 className="text-3xl md:text-5xl font-bold text-purple-500 typing-animation">
          EXPENSE TRACKER
        </h1>
        <p className="text-gray-400 text-sm mt-3 animate-fade-in">Loading Dashboard...</p>
      </div>
    </div>
  );
}
