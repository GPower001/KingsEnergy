import { useState } from "react";

const advantages = [
  {
    title: "Globalize",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80",
    bullets: [
      { heading: "Global Exploration", text: "Market exploration in 100+ countries and territories." },
      { heading: "Veteran", text: "Nearly 7 years of marketing and product experience." },
    ],
  },
  {
    title: "Product Verification",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80",
    bullets: [
      { heading: "Certified Quality", text: "All products undergo rigorous international certification." },
      { heading: "Tested Performance", text: "Verified under extreme environmental conditions." },
    ],
  },
  {
    title: "Technological Innovation",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600&q=80",
    bullets: [
      { heading: "Smart Integration", text: "IoT-enabled monitoring and intelligent adjustment." },
      { heading: "R&D Investment", text: "Continuous innovation in photovoltaic technology." },
    ],
  },
  {
    title: "Safety Drive",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&q=80",
    bullets: [
      { heading: "Explosion-Proof", text: "Superior protection for safe and reliable operation." },
      { heading: "Waterproof Design", text: "IP-rated enclosures for all weather conditions." },
    ],
  },
  {
    title: "Full Service",
    image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=600&q=80",
    bullets: [
      { heading: "Zero After-Sales", text: "Real-time monitoring minimizes maintenance needs." },
      { heading: "24/7 Support", text: "Dedicated global support team always available." },
    ],
  },
];

export default function OurAdvantages() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div
      style={{
        width: "100vw",
        position: "relative",
        left: "50%",
        marginLeft: "-50vw",
        fontFamily: "'Segoe UI', sans-serif",
        background: "#fff",
      }}
    >
      {/* Header */}
      <div className="text-center py-8 md:py-10 px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 md:mb-3">
          Our{" "}
          <span style={{
            background: "linear-gradient(135deg, #f59e0b, #d97706)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>
            Advantages
          </span>
        </h2>
        <p className="text-gray-400 text-xs md:text-sm tracking-wide">
          Business Deepening to Advance the Cause of Global Sustainability
        </p>
      </div>

      {/* Mobile: vertical stacked cards */}
      <div className="md:hidden px-4 pb-10 space-y-4">
        {advantages.map((adv, i) => {
          const isActive = i === activeIndex;
          return (
            <div
              key={adv.title}
              className="relative rounded-2xl overflow-hidden cursor-pointer"
              style={{ height: isActive ? "220px" : "70px", transition: "height 0.5s cubic-bezier(0.4,0,0.2,1)" }}
              onClick={() => setActiveIndex(i)}
            >
              <img src={adv.image} alt={adv.title} className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.6)" }} />
              <div className="absolute inset-0 flex flex-col justify-between p-4">
                <div>
                  <h3 className="text-white font-bold text-base">{adv.title}</h3>
                  <div style={{ height: "2px", marginTop: "6px", background: "linear-gradient(90deg,#f59e0b,#d97706)", width: isActive ? "40px" : "20px", transition: "width 0.5s ease" }} />
                </div>
                <div style={{ opacity: isActive ? 1 : 0, transition: "opacity 0.4s ease 0.2s" }}>
                  {adv.bullets.map((b) => (
                    <div key={b.heading} className="mb-2">
                      <p className="text-white font-semibold text-xs">{b.heading}</p>
                      <p className="text-gray-300 text-xs leading-relaxed">{b.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop: horizontal expanding cards */}
      <div className="hidden md:flex w-full" style={{ height: "480px" }}>
        {advantages.map((adv, i) => {
          const isActive = i === activeIndex;
          return (
            <div
              key={adv.title}
              className="relative overflow-hidden cursor-pointer flex-shrink-0"
              style={{
                width: isActive ? "36%" : `${64 / (advantages.length - 1)}%`,
                transition: "width 0.6s cubic-bezier(0.4,0,0.2,1)",
                minWidth: "80px",
              }}
              onMouseEnter={() => setActiveIndex(i)}
            >
              <img
                src={adv.image} alt={adv.title}
                className="absolute inset-0 w-full h-full object-cover object-center"
                style={{ transition: "transform 0.6s ease", transform: isActive ? "scale(1.05)" : "scale(1)" }}
              />
              <div className="absolute inset-0" style={{
                background: isActive
                  ? "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.3) 100%)"
                  : "rgba(0,0,0,0.55)",
                transition: "background 0.6s ease",
              }} />
              <div className="absolute inset-0 flex flex-col justify-between p-6">
                <div>
                  <h3 className="text-white font-bold leading-tight"
                    style={{ fontSize: isActive ? "1.4rem" : "1rem", transition: "font-size 0.6s ease" }}>
                    {adv.title}
                  </h3>
                  <div style={{ height: "2px", marginTop: "10px", background: "linear-gradient(90deg,#f59e0b,#d97706)", width: isActive ? "60px" : "30px", transition: "width 0.6s ease" }} />
                </div>
                <div style={{ opacity: isActive ? 1 : 0, transform: isActive ? "translateY(0)" : "translateY(16px)", transition: "opacity 0.5s ease 0.2s, transform 0.5s ease 0.2s" }}>
                  {adv.bullets.map((b) => (
                    <div key={b.heading} className="mb-4">
                      <p className="text-white font-semibold text-sm mb-1">{b.heading}</p>
                      <p className="text-gray-300 text-xs leading-relaxed">{b.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}