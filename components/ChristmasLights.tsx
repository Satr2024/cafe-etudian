import React from 'react';

const lightColors = ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93', '#ef476f', '#06d6a0'];

interface ChristmasLightsProps {
    className?: string;
}

const ChristmasLights: React.FC<ChristmasLightsProps> = ({ className = "" }) => {
  const lightCount = 30;
  
  return (
    <div className={`w-full h-16 relative overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
      {/* The wire */}
      <div className="absolute top-1/2 left-0 w-full h-[3px] bg-gray-800/80 shadow-sm transform -translate-y-1/2"></div>
      
      {Array.from({ length: lightCount }).map((_, i) => {
        const color = lightColors[i % lightColors.length];
        const animationDelay = `${Math.random() * 2}s`;
        const leftPosition = `${(i / (lightCount - 1)) * 96 + 2}%`; // Position from 2% to 98%

        return (
          <div
            key={i}
            className="light"
            style={{
              '--light-color': color,
              left: leftPosition,
              animationDelay,
            } as React.CSSProperties}
          ></div>
        );
      })}
    </div>
  );
};

export default ChristmasLights;