import React from 'react';

// This component simulates a "heavy" part of the application.
// In a real app, this could be a complex chart library, a rich text editor, or a large data grid.
const HeavyComponent: React.FC = () => {
  // Simulate some heavy computation or rendering
  const items = Array.from({ length: 200 }, (_, i) => `Item ${i + 1}`);

  return (
    <div className="p-4 border border-indigo-500/30 rounded-lg bg-indigo-950/30 animate-fade-in">
      <h3 className="text-xl font-bold text-indigo-300 mb-2">Heavy Component Loaded!</h3>
      <p className="text-slate-300 mb-4">
        This component's code was downloaded and executed only when you clicked the button.
        This technique, called code-splitting, is great for improving initial page load times.
      </p>
      <div className="h-48 overflow-y-auto bg-slate-900/60 p-2 rounded">
        <ul className="text-sm text-slate-400">
          {items.map(item => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </div>
  );
};

export default HeavyComponent;