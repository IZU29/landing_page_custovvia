import React from "react";

export default function BackToHome() {
  return (
    <a
      href="/"
      className="absolute group inline-flex items-center gap-2 text-sm font-medium text-white  transition-colors duration-200"
    >
      {/* Left Arrow Icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="currentColor"
        className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform duration-200 ease-out"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
        />
      </svg>
      
      <span>Back to Home</span>
    </a>
  );
}