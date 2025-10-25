import React from 'react';
import { SparklesIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center space-x-2">
            <SparklesIcon className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-slate-800">
                Smart Planner
            </h1>
        </div>
        <p className="mt-1 text-slate-500">Your intelligent assistant for productivity</p>
      </div>
    </header>
  );
};

export default Header;