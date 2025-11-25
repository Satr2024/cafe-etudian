
import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Activities from './components/Activities';
import Location from './components/Location';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Snowfall from './components/Snowfall';
import Suggestions from './components/Suggestions';
import Reviews from './components/Reviews';

const App: React.FC = () => {
  const [showLights, setShowLights] = useState<boolean>(true);

  useEffect(() => {
    const savedState = localStorage.getItem('christmasLightsEnabled');
    if (savedState !== null) {
      setShowLights(savedState === 'true');
    }
  }, []);

  const toggleLights = () => {
    const newState = !showLights;
    setShowLights(newState);
    localStorage.setItem('christmasLightsEnabled', String(newState));
  };

  return (
    <div className="relative overflow-x-hidden">
      <Snowfall />
      <Hero showLights={showLights} />
      <main className="bg-[#FFFBF2] relative">
        <button 
            onClick={toggleLights}
            className="fixed bottom-6 right-6 z-50 bg-white p-3 rounded-full shadow-xl border-2 border-red-500 text-2xl hover:scale-110 transition-transform duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 flex items-center justify-center w-14 h-14"
            aria-label={showLights ? "Éteindre les lumières" : "Allumer les lumières"}
            title={showLights ? "Éteindre les lumières" : "Allumer les lumières"}
        >
            {showLights ? '🎄' : '💡'} 
        </button>

        <About />
        <Menu />
        <Activities />
        <Suggestions />
        <Reviews />
        <Location />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
