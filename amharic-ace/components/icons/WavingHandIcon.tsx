import React from 'react';

const WavingHandIcon: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <div className="relative w-24 h-24">
        <div className="animate-wave-hand">
           {/* This SVG is a simplified hand with a raised index finger */}
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_0_10px_rgba(147,112,219,0.8)]">
            <path d="M22 58C15.3726 58 10 52.6274 10 46V30C10 23.3726 15.3726 18 22 18H42C48.6274 18 54 23.3726 54 30V46C54 52.6274 48.6274 58 42 58H22Z" fill="#483d8b"/> {/* darkslateblue */}
            <g className="animate-wag-finger">
               <path d="M16 18C16 11.3726 21.3726 6 28 6H28C34.6274 6 40 11.3726 40 18V30H24V18Z" transform="translate(-8, -4)" fill="#9370db"/> {/* mediumpurple */}
            </g>
             <path d="M22 30H42" stroke="white" strokeOpacity="0.3" strokeWidth="2" strokeLinecap="round"/>
             <path d="M22 38H42" stroke="white" strokeOpacity="0.3" strokeWidth="2" strokeLinecap="round"/>
             <path d="M22 46H42" stroke="white" strokeOpacity="0.3" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
      </div>
      <p className="mt-4 text-center text-purple-300 animate-pulse">
        Wait! Don’t forget again!
      </p>
    </div>
  );
};
export default WavingHandIcon;