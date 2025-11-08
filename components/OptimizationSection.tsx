import React from 'react';

interface OptimizationSectionProps {
  title: string;
  explanation: string;
  children: React.ReactNode;
}

export const OptimizationSection: React.FC<OptimizationSectionProps> = ({ title, explanation, children }) => {
  return (
    <section className="bg-slate-800/50 p-6 rounded-2xl shadow-2xl shadow-black/20 border border-slate-700 backdrop-blur-lg">
      <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-fuchsia-400 mb-3">
        {title}
      </h2>
      <p className="text-slate-400 mb-6 whitespace-pre-line">{explanation}</p>
      <div className="mt-4">
        {children}
      </div>
    </section>
  );
};