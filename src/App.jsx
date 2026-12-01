import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import Page1 from './Sections/Page1';
import TheCouple from './Sections/TheCouple';
import StarCards from './Sections/StarCards';
import Countdown from './Sections/Countdown';
import Closing from './Sections/Closing';
import WeddingAudio from './assets/Images/Audio/Weddiogaudio.mp3';
import Venue from './Sections/Venue';

const App = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.85;

    const removeUnlockListeners = () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('click', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };

    const startPlayback = () => {
      audio.muted = false;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            removeUnlockListeners();
          })
          .catch(() => {
            setIsPlaying(false);
          });
      }
    };

    const unlockAudio = () => {
      startPlayback();
    };

    // Attempt immediate unmuted autoplay on page load
    startPlayback();

    // Retry once audio metadata/buffer is ready
    audio.addEventListener('canplaythrough', startPlayback, { once: true });

    // Instant fallback on first user interaction if browser blocks unmuted autoplay
    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('touchstart', unlockAudio, { passive: true });
    window.addEventListener('click', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio);

    return () => {
      audio.removeEventListener('canplaythrough', startPlayback);
      removeUnlockListeners();
      audio.pause();
    };
  }, []);

  const toggleAudio = (e) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.muted = false;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#091717] relative overflow-x-hidden">
      {/* Background Wedding Audio */}
      <audio ref={audioRef} src={WeddingAudio} autoPlay loop playsInline preload="auto" />

      {/* Side Floating Audio Toggle Button */}
      <button
        type="button"
        onClick={toggleAudio}
        aria-label={isPlaying ? 'Mute wedding music' : 'Play wedding music'}
        className="fixed bottom-5 right-5 z-50 w-11 h-11 rounded-full bg-[#152e2d]/90 border border-[#f3d078]/65 text-[#f3d078] shadow-[0_8px_24px_rgba(0,0,0,0.65),0_0_16px_rgba(243,208,120,0.22)] flex items-center justify-center hover:scale-105 active:scale-95 transition-transform backdrop-blur-md cursor-pointer"
      >
        {isPlaying ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
      </button>

      <Page1 />
      <TheCouple />
      <StarCards />
      <Venue/>
      <Countdown />
      <Closing />

    </div>
  );
};

export default App;