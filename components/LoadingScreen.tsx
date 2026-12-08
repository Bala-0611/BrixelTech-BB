import React, { useEffect, useState, useRef } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
  isVideoReady?: boolean;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete, isVideoReady = false }) => {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const isVideoReadyRef = useRef(isVideoReady);

  useEffect(() => {
    isVideoReadyRef.current = isVideoReady;
  }, [isVideoReady]);

  useEffect(() => {
    let animationFrameId: number;
    const startTime = performance.now();
    // Swift and snappy 1.4s base pacing for maximum speed
    const minDuration = 1400;
    const maxDuration = 2200;

    const step = (now: number) => {
      const elapsed = now - startTime;
      
      // Calculate progress percentage
      let currentProgress = Math.min(90, (elapsed / minDuration) * 90);
      
      // If video is ready or minDuration reached, accelerate to 100%
      if (isVideoReadyRef.current || elapsed >= maxDuration) {
        const remainingElapsed = Math.max(0, elapsed - minDuration * 0.7);
        const finishProgress = 90 + Math.min(10, (remainingElapsed / 300) * 10);
        currentProgress = Math.min(100, finishProgress);
      }

      setProgress(Math.round(currentProgress));

      if (currentProgress >= 100) {
        setTimeout(() => {
          setIsFinished(true);
          setTimeout(() => {
            onComplete();
          }, 600);
        }, 150);
      } else {
        animationFrameId = requestAnimationFrame(step);
      }
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col justify-center items-center bg-[#050508] text-white select-none overflow-hidden transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isFinished
          ? 'opacity-0 scale-[1.02] blur-sm pointer-events-none'
          : 'opacity-100 scale-100'
      }`}
      style={{ fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, sans-serif" }}
    >
      {/* Ambient Red Atmospheric Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[550px] h-[350px] sm:h-[550px] bg-red-600/[0.08] rounded-full blur-[130px] pointer-events-none transition-all duration-700"
        style={{
          transform: `translate(-50%, -50%) scale(${0.85 + (progress / 100) * 0.25})`,
        }}
      />

      {/* Pure Typographic Core */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        
        {/* Main Title: BRIXEL TECH */}
        <h1 
          className="text-4xl sm:text-6xl md:text-7xl font-black tracking-[0.12em] sm:tracking-[0.16em] uppercase text-white transition-all duration-700"
          style={{
            opacity: progress > 8 ? 1 : 0,
            transform: `translateY(${progress > 8 ? '0px' : '14px'})`,
          }}
        >
          BRIXEL <span className="text-red-500 drop-shadow-[0_0_25px_rgba(239,68,68,0.55)]">TECH</span>
        </h1>

        {/* Subtitle: We build pixels with bricks */}
        <p 
          className="mt-3 sm:mt-5 text-xs sm:text-sm md:text-base font-light tracking-[0.25em] sm:tracking-[0.35em] text-white/70 uppercase transition-all duration-700 delay-100"
          style={{
            opacity: progress > 22 ? 1 : 0,
            transform: `translateY(${progress > 22 ? '0px' : '10px'})`,
          }}
        >
          We build pixels with bricks
        </p>

        {/* Ultra-Thin Minimalist Loading Hairline */}
        <div 
          className="mt-8 sm:mt-10 w-32 sm:w-44 h-[1.5px] bg-white/10 rounded-full overflow-hidden relative transition-all duration-500"
          style={{
            opacity: progress > 15 ? 1 : 0,
          }}
        >
          <div
            className="h-full bg-gradient-to-r from-red-600 via-red-500 to-rose-400 rounded-full transition-all duration-75 ease-out relative"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white rounded-full blur-[0.5px] shadow-[0_0_8px_#ef4444]" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
