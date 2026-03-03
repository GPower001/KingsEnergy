import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/KingsLogo.jpeg';

const navLinks = [
  { to: "/about", label: "About" },
  { to: "/products", label: "Products" },
  { to: "/solutions", label: "Solutions & Cases" },
  { to: "/news", label: "News" },
  { to: "/service", label: "Service" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMenuOpen]);

  const isExpanded = isScrolled || isHovered;
  const close = () => setIsMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500 ease-in-out ${
          isExpanded ? 'bg-white shadow-md py-3' : 'bg-transparent py-4'
        }`}
        onMouseEnter={() => !isScrolled && setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="flex items-center justify-between max-w-[1600px] mx-auto px-5 md:px-12 lg:px-20">

          {/* Logo */}
          <div className="flex-shrink-0 z-10 flex items-center gap-2">
            <img src={logo} alt="Kings Energy Logo" className="h-8 w-8 md:h-10 md:w-10 object-contain rounded-full" />
            <Link
              to="/"
              className={`text-xl md:text-2xl font-bold tracking-wide transition-all duration-500 ${
                isExpanded
                  ? 'bg-gradient-to-r from-yellow-400 to-black bg-clip-text text-transparent'
                  : 'text-white'
              }`}
            >
              Kings Energy
            </Link>
          </div>

          {/* Desktop nav */}
          <div className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0">
            <nav className={`transition-all duration-500 ease-in-out ${
              isExpanded ? 'bg-transparent px-0 py-0' : 'bg-white/95 backdrop-blur-md rounded-full shadow-lg px-10 py-3.5'
            }`}>
              <ul className="flex items-center gap-8">
                {navLinks.map(({ to, label }) => (
                  <li key={to}>
                    <Link to={to} className="font-medium text-sm whitespace-nowrap bg-gradient-to-r from-yellow-400 to-black bg-clip-text text-transparent hover:opacity-70 transition-opacity duration-200">
                      {label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/contact" className="rounded-full px-8 py-2.5 text-sm font-medium bg-gradient-to-r from-yellow-400 to-black text-white hover:opacity-80 transition-opacity duration-200">
                    Contact
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Right: search + hamburger */}
          <div className="flex items-center gap-2 flex-shrink-0 z-10">
            <button className={`p-2 rounded-full hidden md:flex transition-colors duration-500 ${
              isExpanded ? 'text-gray-800 hover:bg-gray-100' : 'text-white hover:bg-white/10'
            }`}>
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Animated hamburger */}
            <button
              className="lg:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 z-[60]"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <span
                className="block h-0.5 w-6 rounded transition-all duration-400 ease-in-out"
                style={{
                  background: isMenuOpen ? '#fff' : (isExpanded ? '#1a1a1a' : '#fff'),
                  transform: isMenuOpen ? 'translateY(8px) rotate(45deg)' : 'none',
                }}
              />
              <span
                className="block h-0.5 w-6 rounded transition-all duration-300 ease-in-out"
                style={{
                  background: isMenuOpen ? '#fff' : (isExpanded ? '#1a1a1a' : '#fff'),
                  opacity: isMenuOpen ? 0 : 1,
                  transform: isMenuOpen ? 'scaleX(0)' : 'scaleX(1)',
                }}
              />
              <span
                className="block h-0.5 w-6 rounded transition-all duration-400 ease-in-out"
                style={{
                  background: isMenuOpen ? '#fff' : (isExpanded ? '#1a1a1a' : '#fff'),
                  transform: isMenuOpen ? 'translateY(-8px) rotate(-45deg)' : 'none',
                }}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile: backdrop */}
      <div
        className="fixed inset-0 z-40 lg:hidden transition-all duration-500"
        style={{
          background: 'rgba(0,0,0,0.5)',
          opacity: isMenuOpen ? 1 : 0,
          pointerEvents: isMenuOpen ? 'all' : 'none',
          backdropFilter: isMenuOpen ? 'blur(4px)' : 'none',
        }}
        onClick={close}
      />

      {/* Mobile: slide-in drawer from right */}
      <div
        className="fixed top-0 right-0 h-full z-50 lg:hidden flex flex-col"
        style={{
          width: '75vw',
          maxWidth: '320px',
          background: 'linear-gradient(160deg, #0f172a 0%, #1e2a4a 60%, #162040 100%)',
          transform: isMenuOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.45s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: isMenuOpen ? '-8px 0 40px rgba(0,0,0,0.4)' : 'none',
        }}
      >
        {/* Drawer header */}
        <div className="flex items-center gap-2 px-6 pt-6 pb-8 border-b border-white/10">
          <img src={logo} alt="Kings Energy Logo" className="h-8 w-8 object-contain rounded-full" />
          <span
            className="text-lg font-bold tracking-wide"
            style={{
              background: 'linear-gradient(135deg, #f59e0b, #d97706)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Kings Energy
          </span>
        </div>

        {/* Nav links — stagger in */}
        <nav className="flex-1 px-6 py-6 overflow-y-auto">
          <ul className="space-y-1">
            {navLinks.map(({ to, label }, i) => (
              <li
                key={to}
                style={{
                  opacity: isMenuOpen ? 1 : 0,
                  transform: isMenuOpen ? 'translateX(0)' : 'translateX(30px)',
                  transition: `opacity 0.4s ease ${0.1 + i * 0.07}s, transform 0.4s ease ${0.1 + i * 0.07}s`,
                }}
              >
                <Link
                  to={to}
                  onClick={close}
                  className="flex items-center gap-3 py-3.5 px-4 rounded-xl text-white font-medium text-base hover:bg-white/10 transition-colors duration-200 group"
                >
                  <span
                    className="w-1 h-5 rounded-full transition-all duration-300 group-hover:h-8"
                    style={{ background: 'linear-gradient(to bottom, #f59e0b, #d97706)' }}
                  />
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Contact CTA */}
          <div
            className="mt-6"
            style={{
              opacity: isMenuOpen ? 1 : 0,
              transform: isMenuOpen ? 'translateX(0)' : 'translateX(30px)',
              transition: `opacity 0.4s ease ${0.1 + navLinks.length * 0.07}s, transform 0.4s ease ${0.1 + navLinks.length * 0.07}s`,
            }}
          >
            <Link
              to="/contact"
              onClick={close}
              className="flex items-center justify-center w-full py-3 rounded-full text-white font-semibold text-sm transition-opacity duration-200 hover:opacity-80"
              style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706, #1a1a1a)' }}
            >
              Contact Us
            </Link>
          </div>
        </nav>

        {/* Drawer footer */}
        <div className="px-6 py-5 border-t border-white/10">
          <p className="text-slate-500 text-xs text-center">© 2025 Kings Energy Co., Ltd.</p>
        </div>
      </div>
    </>
  );
};

export default Header;