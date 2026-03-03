import { useState } from "react";

export default function RDInnovation() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative overflow-hidden"
      style={{
        height: "auto",
        minHeight: "280px",
        width: "100vw",
        position: "relative",
        left: "50%",
        marginLeft: "-50vw",
      }}
    >
      <img
        src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1400&q=80"
        alt="R&D Innovation background"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(5,10,25,0.95) 0%, rgba(5,10,25,0.82) 50%, rgba(5,10,25,0.4) 80%, rgba(5,10,25,0.1) 100%)",
        }}
      />

      <div className="relative z-10 flex flex-col justify-center px-6 md:px-16 py-10 md:py-14 max-w-2xl">
        <h2
          className="text-white font-bold text-2xl md:text-3xl mb-4 md:mb-6"
          style={{ fontFamily: "'Segoe UI', sans-serif" }}
        >
          R&D Innovation
        </h2>
        <p
          className="text-gray-300 text-xs md:text-sm leading-relaxed mb-6 md:mb-8"
          style={{ fontFamily: "'Segoe UI', sans-serif" }}
        >
          Torchn batteries are specifically developed and produced for photovoltaic energy storage,
          featuring an aluminum alloy exterior design that is both aesthetically pleasing and
          durable; Torchn batteries have MPPT fast charging function; Adopting intelligent
          integrated design, intelligent adjustment ensures continuous and stable power supply every
          day; Torchn lithium battery high-end products adopt the Internet mode, which can be
          monitored in real time, and truly achieve zero after-sales! Torchn lithium battery, with
          superior explosion-proof and waterproof performance, can be used with confidence!
        </p>

        <button
          className="flex items-center gap-3 w-fit"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <span
            className="w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center text-white flex-shrink-0 transition-all duration-300"
            style={{
              background: hovered
                ? "linear-gradient(135deg, #f59e0b, #d97706)"
                : "linear-gradient(135deg, #f59e0b, #92400e)",
              transform: hovered ? "scale(1.15)" : "scale(1)",
              boxShadow: hovered ? "0 0 20px rgba(245,158,11,0.5)" : "0 2px 8px rgba(245,158,11,0.3)",
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </span>
          <span className="text-white text-sm font-medium tracking-wide" style={{ opacity: hovered ? 1 : 0.85 }}>
            View details
          </span>
        </button>
      </div>
    </div>
  );
}