import { useEffect, useRef, useState } from "react";

const stats = [
  { value: "1988",     label: "Established" },
  { value: "100+",    label: "Country/Region" },
  { value: "3000+",   label: "Daily Output" },
  { value: "35000㎡", label: "Area" },
];

const goldGradient = "linear-gradient(135deg, #f59e0b, #d97706, #1a1a1a)";
const goldGradientText = {
  background: goldGradient,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

export default function CompanyProfile() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / (rect.height - window.innerHeight)));
      const index = Math.min(stats.length - 1, Math.floor(progress * stats.length));
      setActiveIndex(index);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      ref={sectionRef}
      style={{
        background: "#f8f9fb",
        fontFamily: "'Segoe UI', sans-serif",
        minHeight: `${(stats.length + 1) * 20}vh`,
        width: "100vw",
        position: "relative",
        left: "50%",
        marginLeft: "-50vw",
      }}
    >
      {/* Mobile: stacked layout, Desktop: side-by-side */}
      <div className="flex flex-col md:flex-row gap-0 items-start w-full">

        {/* Text content */}
        <div className="flex-1 px-6 md:px-16 py-10 md:py-14">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 leading-snug">
            <span style={goldGradientText}>Kings Energy</span>
            <br />
            <span className="text-gray-800">Co., Ltd.</span>
          </h2>

          <div className="space-y-5 text-gray-600 text-sm md:text-base leading-relaxed">
            <p>
              Kings Solar Energy Co., Ltd. was established in 1988. At the beginning,
              it mainly produced marine batteries. After more than ten years of continuous research
              and excellence in products, as well as the founder's keen insight into the market, it
              timely shifted from the field of traditional energy storage batteries to new ones. In
              the energy industry, environmental protection energy is regarded as the new development
              lifeline of enterprises. In addition to engaging in research and development,
              manufacturing and sales of solar cells and modules, there is also a professional
              technical team designing photovoltaic power generation systems, aiming to become "your
              professional photovoltaic supplier". The factory has a first-class manufacturing
              engineering and management system, and is committed to providing high-performance solar
              system related products at competitive costs.
            </p>
            <p>
              In 2012, we registered the TORCHN brand, through precise positioning of the
              international market, insight into the photovoltaic energy market in Southeast Asia
              and African countries under the new situation, and added overseas warehouses in
              countries such as the Philippines, achieving rapid growth in sales. TORCHN has become
              a well-known brand in the global photovoltaic industry.
            </p>
            <p>
              With a strong commitment to renewable energy, Torchn continues to expand its global
              footprint, serving customers across more than 100 countries and regions.
            </p>
            <p>
              We believe in a future powered by clean energy, and every product we make is a step
              toward that vision. Torchn's dedicated R&D team continuously works on next-generation
              solar and storage solutions.
            </p>
          </div>
        </div>

        {/* Mobile: horizontal stats row; Desktop: vertical sticky panel */}
        <div className="w-full md:w-72 md:flex-shrink-0">

          {/* Mobile stats — 2x2 grid */}
          <div className="grid grid-cols-2 gap-4 px-6 pb-10 md:hidden">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className="bg-white rounded-2xl p-4 shadow-sm"
                style={{ borderLeft: "3px solid #f59e0b" }}
              >
                <div className="text-2xl font-bold" style={goldGradientText}>{stat.value}</div>
                <div className="text-xs font-semibold text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Desktop: sticky animated stats */}
          <div className="hidden md:block px-10 py-14">
            <div className="sticky top-24">
              <div className="relative">
                <svg
                  className="absolute -right-4 -top-4 w-72 h-72 pointer-events-none"
                  style={{ opacity: 0.07 }}
                  viewBox="0 0 200 200" fill="none"
                >
                  <circle cx="100" cy="100" r="90" stroke="#d97706" strokeWidth="1.5" />
                  <ellipse cx="100" cy="100" rx="50" ry="90" stroke="#d97706" strokeWidth="1.5" />
                  <ellipse cx="100" cy="100" rx="90" ry="40" stroke="#d97706" strokeWidth="1.5" />
                  <line x1="10" y1="100" x2="190" y2="100" stroke="#d97706" strokeWidth="1.5" />
                  <line x1="100" y1="10" x2="100" y2="190" stroke="#d97706" strokeWidth="1.5" />
                </svg>
                <div className="relative z-10">
                  {stats.map((stat, i) => {
                    const isActive = i === activeIndex;
                    return (
                      <div key={stat.label} style={{ marginBottom: isActive ? "2rem" : "1.5rem", transition: "all 1.2s cubic-bezier(0.4,0,0.2,1)" }}>
                        <div style={{
                          fontSize: isActive ? "4rem" : "2.4rem", lineHeight: 1,
                          fontWeight: "bold", transition: "all 1.2s cubic-bezier(0.4,0,0.2,1)",
                          opacity: isActive ? 1 : 0.35,
                          ...(isActive ? goldGradientText : { color: "#94a3b8", WebkitTextFillColor: "#94a3b8" }),
                        }}>{stat.value}</div>
                        <div style={{
                          fontSize: isActive ? "0.95rem" : "0.8rem", marginTop: "4px",
                          fontWeight: 600, transition: "all 1.2s cubic-bezier(0.4,0,0.2,1)",
                          opacity: isActive ? 1 : 0.35,
                          ...(isActive ? goldGradientText : { color: "#94a3b8", WebkitTextFillColor: "#94a3b8" }),
                        }}>{stat.label}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}