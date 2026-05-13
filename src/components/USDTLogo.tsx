import React from 'react';

export default function USDTLogo({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* USDT Green Circle */}
      <circle cx="45" cy="45" r="45" fill="#26A17B"/>
      {/* USDT 'T' */}
      <path d="M54.5 35.5h10v-9h-39v9h10V65h9V35.5z" fill="#fff"/>
      {/* Ring */}
      <path d="M45 52c-15 0-25-2-25-5s10-5 25-5 25 2 25 5-10 5-25 5zm0-2c10 0 18-1.5 18-3s-8-3-18-3-18 1.5-18 3 8 3 18 3z" fill="#fff"/>
      
      {/* TRON Red Circle overlap */}
      <circle cx="75" cy="75" r="25" fill="#FF060B" stroke="#ffffff" strokeWidth="3"/>
      {/* TRON Icon */}
      <path d="M75 58l-12 25h24L75 58zM68 80l4-15 4 15h-8zm7-17l4 15 4-15h-8z" fill="#fff"/>
      <path d="M75 62l-7 16h14L75 62z" fill="#fff"/>
    </svg>
  );
}
