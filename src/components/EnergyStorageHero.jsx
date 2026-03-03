import { useState } from "react";

export default function EnergyStorageHero() {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="relative bg-white flex items-center justify-center font-sans overflow-hidden">
      <div className="w-full max-w-5xl mx-auto px-6 md:px-8 py-10 md:py-14 flex flex-col md:flex-row items-center gap-8 md:gap-16 relative z-10">

        {/* Logo K — smaller on mobile */}
        <div className="flex-shrink-0 relative w-32 h-32 md:w-52 md:h-52">
          <svg viewBox="0 0 200 220" className="w-full h-full drop-shadow-xl" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <clipPath id="kClip">
                <polygon points="20,10 65,10 65,85 145,10 195,10 105,110 195,210 145,210 65,135 65,210 20,210" />
              </clipPath>
            </defs>
            <image
              href="https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=400&q=80"
              x="0" y="0" width="200" height="220"
              clipPath="url(#kClip)"
              preserveAspectRatio="xMidYMid slice"
            />
            <polygon
              points="20,10 65,10 65,85 145,10 195,10 105,110 195,210 145,210 65,135 65,210 20,210"
              fill="none" stroke="white" strokeWidth="3" opacity="0.5"
            />
          </svg>
        </div>

        {/* Text content */}
        <div className="flex-1 space-y-4 md:space-y-6 text-center md:text-left">
          <h1
            className="text-xl md:text-3xl font-bold leading-tight text-gray-800"
            style={{ fontFamily: "'Georgia', serif", letterSpacing: "-0.5px" }}
          >
            Explore and adopt new solutions for{" "}
            <span
              className="font-bold"
              style={{
                background: "linear-gradient(135deg, #f59e0b, #d97706, #1a1a1a)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              safe and efficient energy storage
            </span>
          </h1>

          <button
            className="flex items-center gap-3 mt-2 mx-auto md:mx-0"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            <span
              className="w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center text-white transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, #f59e0b, #d97706)",
                transform: hovered ? "scale(1.15)" : "scale(1)",
                boxShadow: hovered ? "0 0 20px rgba(245,158,11,0.5)" : "0 2px 8px rgba(245,158,11,0.3)",
              }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
            <span className="text-gray-600 text-sm font-medium tracking-wide">
              Believe your life will get better!
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}