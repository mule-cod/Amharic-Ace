import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({ children, className = '', onClick }) => {
  const interactiveClasses = onClick 
    ? 'cursor-pointer transition-all duration-300 hover:border-green-400 hover:shadow-green-500/40' 
    : '';

  return (
    <div
      onClick={onClick}
      className={`bg-black/50 backdrop-blur-md rounded-2xl p-4 md:p-6 border border-green-500/30 shadow-lg shadow-green-500/10 ${interactiveClasses} ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;