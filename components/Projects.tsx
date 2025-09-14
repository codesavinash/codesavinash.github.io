'use client';
import React from 'react';
import Lottie from 'lottie-react';
import comingSoonAnimation from '@/public/coming-soon.json';

export function Projects() {
  return (
    <div
      id="projects"
      className="w-full max-w-6xl flex flex-col items-center justify-center px-6 py-20 sm:min-h-screen"
    >
      <h2 className="text-4xl font-bold mb-10 text-[#e8390d]">Projects</h2>

      {/* Animation */}
      <div className="w-full flex justify-center items-center">
        <div className="w-64 h-64 sm:w-96 sm:h-96">
          <Lottie animationData={comingSoonAnimation} loop />
        </div>
      </div>

      {/* Message */}
      <p className="mt-6 text-xl text-gray-700 dark:text-gray-300 text-center">
        Projects coming soon! Stay tuned.
      </p>
    </div>
  );
}