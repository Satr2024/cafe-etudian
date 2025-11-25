
import React, { useState, useRef, useEffect } from 'react';

const AudioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  // Royalty-free Jingle Bells music (Kevin MacLeod via Wikimedia Commons)
  const audioUrl = "https://upload.wikimedia.org/wikipedia/commons/8/89/Jingle_Bells_by_Kevin_MacLeod.ogg";

  useEffect(() => {
    if (audioRef.current) {
        // Set initial volume to be subtle
        audioRef.current.volume = 0.2; 
        
        // Attempt to autoplay
        const playPromise = audioRef.current.play();
        
        if (playPromise !== undefined) {
            playPromise.then(() => {
                setIsPlaying(true);
            }).catch(error => {
                // Autoplay was prevented by the browser policy
                console.log("Autoplay prevented:", error);
                setIsPlaying(false);
            });
        }
    }
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="fixed bottom-24 right-6 z-50">
      <audio ref={audioRef} src={audioUrl} loop />
      <button 
          onClick={togglePlay}
          className={`bg-white p-3 rounded-full shadow-xl border-2 ${isPlaying ? 'border-green-500' : 'border-gray-400'} text-2xl hover:scale-110 transition-transform duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 flex items-center justify-center w-14 h-14`}
          aria-label={isPlaying ? "Arrêter la musique" : "Jouer la musique"}
          title={isPlaying ? "Arrêter la musique" : "Jouer la musique"}
      >
          {isPlaying ? '🔊' : '🔇'} 
      </button>
    </div>
  );
};

export default AudioPlayer;
