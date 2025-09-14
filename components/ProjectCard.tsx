'use client';
import React from 'react';
import Image from 'next/image';

interface ProjectCardProps {
  title: string;
  img: string;
  onClick?: () => void;
}

export default function ProjectCard({ title, img, onClick }: ProjectCardProps) {
  return (
    <div
      onClick={onClick}
      className="relative cursor-pointer rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300"
    >
      <Image
        src={img}
        alt={title}
        fill
        className="object-cover w-full h-full"
      />
      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
        <h3 className="text-white text-xl font-bold">{title}</h3>
      </div>
    </div>
  );
}