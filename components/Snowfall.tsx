
import React from 'react';

const snowflakes = ['❄', '❅', '❆'];

const Snowfall: React.FC = () => {
  const snowflakeCount = 50;

  const renderSnowflakes = () => {
    const flakes = [];
    for (let i = 0; i < snowflakeCount; i++) {
      const style: React.CSSProperties = {
        left: `${Math.random() * 100}vw`,
        animationDuration: `${Math.random() * 10 + 5}s`,
        animationDelay: `${Math.random() * 5}s`,
        fontSize: `${Math.random() * 0.75 + 0.5}rem`,
      };
      const flakeChar = snowflakes[Math.floor(Math.random() * snowflakes.length)];
      flakes.push(<div key={i} className="snowflake" style={style}>{flakeChar}</div>);
    }
    return flakes;
  };

  return <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-50">{renderSnowflakes()}</div>;
};

export default Snowfall;