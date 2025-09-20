
import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center z-50">
      <div className="w-16 h-16 border-4 border-t-4 border-t-blue-500 border-slate-200 rounded-full animate-spin"></div>
      <p className="text-white text-lg mt-4">AI is evaluating the sheet, please wait...</p>
    </div>
  );
};

export default Loader;
