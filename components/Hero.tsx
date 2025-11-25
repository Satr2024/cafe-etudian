
import React from 'react';
import ChristmasLights from './ChristmasLights';

interface HeroProps {
    showLights: boolean;
}

const Hero: React.FC<HeroProps> = ({ showLights }) => {
  return (
    <header className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#d94a0d] via-[#f97316] to-[#fdba74] text-white p-6 text-center overflow-hidden">
        {showLights && <ChristmasLights className="absolute top-0 left-0 z-20" />}
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 flex flex-col items-center">
            
            {/* Logo Box */}
            <div className="bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-2xl transition-transform duration-300 hover:scale-105 hover:-rotate-1 relative z-10 mb-8">
                    <svg
                    viewBox="0 0 105 105"
                    className="w-32 h-32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-label="YMCA Logo"
                >
                    {/* Dark Red Part: Left arm and stem */}
                    <path
                    d="M10 5 L40 5 L65 50 L65 95 L35 95 L35 50 Z"
                    fill="#781d2e" 
                    />
                    {/* Bright Red Part: Right triangle */}
                    <path
                    d="M45 5 L95 5 L65 50 Z"
                    fill="#ef3e42"
                    />
                </svg>
            </div>

            <div className="flex items-center justify-center gap-4 mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="#166534" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" className="text-green-800 drop-shadow-md"><path d="M8 19c-1.3 0-2.4-.5-3.2-1.3-.8-.8-1.3-2-1.3-3.2 0-2.8 3.5-6.5 4.5-7.5 1-1 4.5-4.5 7.5-4.5 1.2 0 2.4.5 3.2 1.3.8.8 1.3 2 1.3 3.2 0 2.8-3.5 6.5-4.5 7.5-1 1-4.5 4.5-7.5 4.5Z"/><path d="M12 19c-1.3 0-2.4-.5-3.2-1.3-.8-.8-1.3-2-1.3-3.2 0-2.8 3.5-6.5 4.5-7.5 1-1 4.5-4.5 7.5-4.5 1.2 0 2.4.5 3.2 1.3.8.8 1.3 2 1.3 3.2 0 2.8-3.5 6.5-4.5 7.5-1 1-4.5 4.5-7.5 4.5Z" transform="rotate(45 12 12) translate(2 0)"/><circle cx="12" cy="12" r="2" fill="#ef4444" stroke="none"/></svg>
                
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight title-3d drop-shadow-lg">
                    Café-Étudiant
                </h1>
                
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="#166534" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" className="text-green-800 drop-shadow-md transform scale-x-[-1]"><path d="M8 19c-1.3 0-2.4-.5-3.2-1.3-.8-.8-1.3-2-1.3-3.2 0-2.8 3.5-6.5 4.5-7.5 1-1 4.5-4.5 7.5-4.5 1.2 0 2.4.5 3.2 1.3.8.8 1.3 2 1.3 3.2 0 2.8-3.5 6.5-4.5 7.5-1 1-4.5 4.5-7.5 4.5Z"/><path d="M12 19c-1.3 0-2.4-.5-3.2-1.3-.8-.8-1.3-2-1.3-3.2 0-2.8 3.5-6.5 4.5-7.5 1-1 4.5-4.5 7.5-4.5 1.2 0 2.4.5 3.2 1.3.8.8 1.3 2 1.3 3.2 0 2.8-3.5 6.5-4.5 7.5-1 1-4.5 4.5-7.5 4.5Z" transform="rotate(45 12 12) translate(2 0)"/><circle cx="12" cy="12" r="2" fill="#ef4444" stroke="none"/></svg>
            </div>

            <p className="text-3xl font-light mb-4 text-orange-100">L'Entre-2</p>

            <p className="max-w-xl text-lg md:text-xl text-orange-50 font-medium mb-8">
                Un lieu chaleureux où les étudiants peuvent se détendre, manger, jouer et socialiser
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
                <button className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-semibold py-2 px-4 rounded-full flex items-center gap-2 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m4 6 8-4 8 4"/><path d="m18 10 4 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8l4-2"/><path d="M14 22v-4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v4"/><path d="M18 5v17"/><path d="M6 5v17"/><path d="M12 5v17"/></svg>
                    École secondaire Antoine-De-Saint-Exupéry
                </button>
                <button className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-semibold py-2 px-4 rounded-full flex items-center gap-2 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                    Local H115
                </button>
                <a href="https://maps.app.goo.gl/sWmSziwm5nZVurcc9" target="_blank" rel="noopener noreferrer" className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-full flex items-center gap-2 shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
                    Itinéraire
                </a>
            </div>

            <a href="https://www.instagram.com/stex_cafeetudiant" target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-2 px-5 rounded-full flex items-center gap-2 shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                Instagram
            </a>
        </div>
    </header>
  );
};

export default Hero;
