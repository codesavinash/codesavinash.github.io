'use client';
import React from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';

interface ProjectModalProps {
  title: string;
  description: string;
  thumbnail: string;
  onClose: () => void;
}

export default function ProjectModal({ title, description, thumbnail, onClose }: ProjectModalProps) {
  return (
    <div
      className="fixed inset-0 z-[1000] bg-black/50 backdrop-blur-sm flex items-center justify-center px-5 sm:px-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-gradient-to-tl from-orange-500 to-red-600 rounded-xl overflow-hidden p-6 shadow-lg"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-white bg-black/30 hover:bg-black/50 p-2 rounded-full"
        >
          <X size={20} />
        </button>

        <h2 className="text-2xl font-bold text-white">{title}</h2>
        <p className="text-white/80 mt-2">{description}</p>

        <div className="relative w-full h-64 sm:h-96 my-4">
          <Image
            src={thumbnail}
            alt={title}
            fill
            className="object-contain rounded-lg"
          />
        </div>
      </div>
    </div>
  );
}