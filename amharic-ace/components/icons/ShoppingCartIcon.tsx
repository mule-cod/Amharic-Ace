import React from 'react';

const ShoppingCartIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c.51 0 .962-.343 1.087-.835l1.823-6.431A1.125 1.125 0 0018.143 8.25H5.438M7.5 14.25L5.106 5.165A1.125 1.125 0 004.02 4.5H3" />
    </svg>
);

export default ShoppingCartIcon;
