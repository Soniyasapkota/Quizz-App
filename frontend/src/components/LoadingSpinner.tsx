import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
        <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-r-purple-400 rounded-full animate-spin animate-reverse"></div>
      </div>
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-700">Loading...</h3>
        <p className="text-sm text-gray-500">Please wait while we prepare everything</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;