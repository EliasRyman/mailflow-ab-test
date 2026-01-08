import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <img
        src="/logo.svg"
        alt="Mailflow"
        className="h-5 md:h-7 w-auto"
      />
      <span className="text-base md:text-lg font-bold tracking-tight text-white">MAILFLOW</span>
    </div>
  );
};