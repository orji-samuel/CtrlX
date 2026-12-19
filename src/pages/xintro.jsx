
import { useEffect, useState } from "react";

export default function CtrlXIntro() {
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFinished(true);
    }, 2900);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col
        items-center justify-center bg-black
        transition-opacity duration-700
        ${finished ? "opacity-0 pointer-events-none" : "opacity-100"}`}
    >
      {/* Animated logo */}
      <div className="relative flex items-center justify-center">
        <svg
          viewBox="0 0 100 100"
          className="h-32 w-32 md:h-44 md:w-44"
          fill="none"
        >
          {/* Left V */}
          <path
            className="v-left"
            d="M60 18 L40 50 L60 82"
            stroke="white"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Right V */}
          <path
            className="v-right"
            d="M40 18 L60 50 L40 82"
            stroke="white"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Cutting line */}
          <path
            className="cut-line"
            d="M5 50 H95"
            stroke="white"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      {/* Company name */}
      <h1 className="mt-6 text-2xl md:text-3xl
        font-bold tracking-[0.35em] text-white
        animate-brand">
        CTRL X
      </h1>

      <p className="mt-3 text-[10px] tracking-[0.4em]
        text-neutral-500 uppercase animate-brand">
        Technology. Creativity. Innovation.
      </p>
    </div>
  );
}
