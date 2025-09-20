
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center">
        <span className="text-3xl mr-3">📝</span>
        <h1 className="text-xl md:text-2xl font-bold text-slate-800">
          Automated OMR Evaluation & Scoring System
        </h1>
      </div>
    </header>
  );
};

export default Header;
