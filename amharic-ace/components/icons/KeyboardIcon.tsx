import React from 'react';

const KeyboardIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20,5H4C2.897,5,2,5.897,2,7v10c0,1.103,0.897,2,2,2h16c1.103,0,2-0.897,2-2V7C22,5.897,21.103,5,20,5z M4,17V7h16 l0.002,10H4z"></path>
      <path d="M6 9h2v2H6zM9 9h2v2H9zM12 9h2v2h-2zM15 9h2v2h-2zM6 12h2v2H6zM9 12h2v2H9zM12 12h2v2h-2zM15 12h2v2h-2z"></path>
    </svg>
);

export default KeyboardIcon;
