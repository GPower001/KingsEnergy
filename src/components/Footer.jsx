import { useState } from "react";

const ChevronUpIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
    <path d="M18 15l-6-6-6 6" />
  </svg>
);

const footerLinks = [
  { heading: "About", links: ["Company Profile", "Brand House", "Research & Development", "Join Us"] },
  { heading: "Products", links: ["Solar Battery", "Solar Inverter", "Off Grid System"] },
  { heading: "Solutions", links: ["C&I Solutions", "Residential Solutions", "Outdoor Monitoring"] },
];

const footerLinks2 = [
  { heading: "Case", links: ["C&I Cases", "Residential Cases", "Outdoor Monitoring Cases"] },
  { heading: "News", links: ["Company News", "Exhibitions News"] },
  { heading: "Service", links: ["Download", "Aftermarket", "More Support"] },
];

export default function Footer() {
  const [hoveredBack, setHoveredBack] = useState(false);
  const [openSection, setOpenSection] = useState(null);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const allLinks = [...footerLinks, ...footerLinks2];

  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e2a4a 50%, #162040 100%)", fontFamily: "'Segoe UI', sans-serif" }}
    >
      <div className="absolute inset-0 opacity-10 pointer-events-none"
        style={{ backgroundImage: "repeating-linear-gradient(120deg, transparent, transparent 60px, rgba(255,255,255,0.05) 60px, rgba(255,255,255,0.05) 61px)" }}
      />

      <div className="relative z-10 px-5 md:px-8 pt-10 md:pt-14 pb-8 md:pb-10 max-w-7xl mx-auto">

        {/* Mobile: accordion links */}
        <div className="md:hidden mb-8">
          {allLinks.map(({ heading, links }) => (
            <div key={heading} className="border-b border-slate-700">
              <button
                className="w-full flex justify-between items-center py-3 text-white font-bold text-sm"
                onClick={() => setOpenSection(openSection === heading ? null : heading)}
              >
                {heading}
                <span className="text-slate-400" style={{ transform: openSection === heading ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.3s" }}>▾</span>
              </button>
              {openSection === heading && (
                <ul className="pb-3 space-y-2 pl-2">
                  {links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-slate-400 text-sm hover:text-white transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          {/* Mobile contact */}
          <div className="mt-6 space-y-2 text-sm">
            <h4 className="text-white font-bold mb-3">Contact Us</h4>
            {[
              { label: "Email:", value: "alex@cndongtai.com" },
              { label: "Sales Call:", value: "17715121028" },
              { label: "Fax:", value: "0514-82880056" },
            ].map(({ label, value }) => (
              <div key={label} className="flex gap-2">
                <span className="text-white font-semibold w-24 flex-shrink-0">{label}</span>
                <span className="text-slate-300">{value}</span>
              </div>
            ))}
            <div className="flex gap-2">
              <span className="text-white font-semibold w-24 flex-shrink-0">Address:</span>
              <span className="text-slate-300 text-xs leading-relaxed">2nd Floor, Building A, South Gate, West Lake Science and Technology Entrepreneurship Park, Yangzhou City, Jiangsu Province, China</span>
            </div>
          </div>
        </div>

        {/* Desktop: full grid */}
        <div className="hidden md:flex gap-8">
          <div className="flex-1">
            <div className="grid grid-cols-3 gap-8 mb-10">
              {footerLinks.map(({ heading, links }) => (
                <div key={heading}>
                  <h4 className="text-white font-bold text-sm mb-4 tracking-wide">{heading}</h4>
                  <ul className="space-y-2">
                    {links.map((link) => (
                      <li key={link}><a href="#" className="text-slate-400 text-sm hover:text-white transition-colors duration-200">{link}</a></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-8">
              {footerLinks2.map(({ heading, links }) => (
                <div key={heading}>
                  <h4 className="text-white font-bold text-sm mb-4 tracking-wide">{heading}</h4>
                  <ul className="space-y-2">
                    {links.map((link) => (
                      <li key={link}><a href="#" className="text-slate-400 text-sm hover:text-white transition-colors duration-200">{link}</a></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="w-px bg-slate-600 mx-4 self-stretch opacity-60" />
          <div className="w-72 flex-shrink-0">
            <h4 className="text-white font-bold text-sm mb-6 tracking-wide">Contact Us</h4>
            <div className="space-y-3 text-sm">
              {[
                { label: "Email:", value: "alex@cndongtai.com" },
                { label: "Sales Call:", value: "17715121028" },
                { label: "Fax:", value: "0514-82880056" },
              ].map(({ label, value }) => (
                <div key={label} className="flex gap-2">
                  <span className="text-white font-semibold w-24 flex-shrink-0">{label}</span>
                  <span className="text-slate-300">{value}</span>
                </div>
              ))}
              <div className="flex gap-2">
                <span className="text-white font-semibold w-24 flex-shrink-0 leading-relaxed">Company Address:</span>
                <span className="text-slate-300 leading-relaxed">2nd Floor, Building A, South Gate, West Lake Science and Technology Entrepreneurship Park, Yangzhou City, Jiangsu Province, China</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-600 opacity-50 mt-8 md:mt-10 mb-6 md:mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center md:justify-between gap-4">
          <span
            className="text-white text-xl md:text-3xl font-black tracking-widest uppercase"
            style={{ fontFamily: "'Arial Black', 'Impact', sans-serif", letterSpacing: "0.15em" }}
          >
            KiNGS ENERGY
          </span>
          <div className="flex items-center gap-6 md:gap-8">
            <div className="text-center md:text-right">
              <p className="text-slate-400 text-xs">Copyright © 2025 Kings Energy Co., Ltd.</p>
              <p className="text-slate-400 text-xs mt-1">Powered by Kings Energy</p>
            </div>
            <button
              onClick={scrollToTop}
              onMouseEnter={() => setHoveredBack(true)}
              onMouseLeave={() => setHoveredBack(false)}
              className="w-10 h-10 md:w-11 md:h-11 rounded-full border border-slate-500 flex items-center justify-center text-white transition-all duration-300 flex-shrink-0"
              style={{
                background: hoveredBack ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.05)",
                transform: hoveredBack ? "translateY(-2px)" : "translateY(0)",
              }}
            >
              <ChevronUpIcon />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}