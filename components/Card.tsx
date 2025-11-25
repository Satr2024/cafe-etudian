
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div
      className={`bg-white/70 backdrop-blur-sm p-8 rounded-3xl shadow-lg border border-orange-200/50 transition-all duration-300 hover:shadow-2xl hover:scale-[1.03] hover:-translate-y-2 ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;