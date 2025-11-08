import React from 'react';

interface ImageCardProps {
  src: string;
  index: number;
}

export const ImageCard: React.FC<ImageCardProps> = ({ src, index }) => {
  return (
    <div className="bg-slate-800 rounded-lg overflow-hidden shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-fuchsia-500/30">
      <img
        src={src}
        alt={`Sample image ${index}`}
        loading="lazy"
        width="400"
        height="300"
        className="w-full h-64 object-cover"
      />
      <div className="p-4">
        <h3 className="font-bold text-lg text-slate-100">Image {index}</h3>
        <p className="text-sm text-slate-400">This image was lazy-loaded.</p>
      </div>
    </div>
  );
};