// src/components/EnergySection.jsx
import React, { useState, useEffect } from 'react';
import houseImage from '../assets/House.png';
import outdoorImage from '../assets/Outdoor.png';
import windVaneImage from '../assets/WindVane.png';

const EnergySection = () => {
  const [activeSection, setActiveSection] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const sections = [
    {
      id: 0,
      title: "C&I Energy Storage Solutions",
      titleColor: "bg-gradient-to-r from-yellow-400 to-black bg-clip-text text-transparent",
      inactiveColor: "text-gray-400",
      description: "Safe and efficient energy storage tailored for industrial and commercial needs, providing flexible solutions for an efficient and hassle-free experience.",
      image: outdoorImage
    },
    {
      id: 1,
      title: "Residential Energy Storage Solutions",
      titleColor: "bg-gradient-to-r from-yellow-400 to-black bg-clip-text text-transparent",
      inactiveColor: "text-gray-400",
      description: "Reliable home energy storage systems designed for modern households, ensuring power backup and energy independence.",
      image: houseImage
    },
    {
      id: 2,
      title: "Outdoor Monitoring Energy",
      titleColor: "bg-gradient-to-r from-yellow-400 to-black bg-clip-text text-transparent",
      inactiveColor: "text-gray-400",
      description: "Advanced energy solutions for outdoor applications and remote monitoring systems.",
      image: windVaneImage
    }
  ];

  // Auto-slide every 2 seconds - continuous loop
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setActiveSection((prev) => (prev + 1) % sections.length);
      
      setTimeout(() => {
        setIsTransitioning(false);
      }, 1000);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [sections.length]);

  const handleSectionChange = (newIndex) => {
    if (isTransitioning) return;
    
    setIsTransitioning(true);
    setActiveSection(newIndex);
    
    setTimeout(() => {
      setIsTransitioning(false);
    }, 1000);
  };

  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Main Heading */}
        <div className="mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
            Safe And Efficient{' '}
            <span className="relative inline-block text-black">
              Energy Storage Solutions
              <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-black"></span>
            </span>
          </h2>
          <p className="text-base md:text-lg text-gray-700 mt-4">
            Driving The Global Transition To Cleaner, Greener Energy
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Content Sections */}
          <div className="space-y-6">
            {sections.map((section, index) => (
              <div 
                key={section.id}
                className={`border-b border-gray-200 pb-6 cursor-pointer transition-all duration-700 ease-in-out ${
                  index === 0 ? 'border-t pt-6' : ''
                } ${
                  activeSection === index 
                    ? 'opacity-100 scale-100 transform' 
                    : 'opacity-60 hover:opacity-80 scale-98'
                }`}
                onClick={() => handleSectionChange(index)}
              >
                <h3 className={`text-lg md:text-xl font-semibold mb-3 transition-all duration-700 ease-in-out transform ${
                  activeSection === index 
                    ? `${section.titleColor} scale-105` 
                    : section.inactiveColor
                }`}>
                  {section.title}
                </h3>
                
                <div className={`overflow-hidden transition-all duration-700 ease-in-out transform ${
                  activeSection === index 
                    ? 'max-h-[500px] opacity-100 translate-y-0' 
                    : 'max-h-0 opacity-0 -translate-y-4'
                }`}>
                  <p className="text-sm md:text-base text-gray-600 mb-4 leading-relaxed">
                    {section.description}
                  </p>
                  <button className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-black text-white px-5 py-2 rounded-full hover:from-yellow-500 hover:to-gray-800 hover:scale-105 transition-all duration-300 text-sm shadow-md hover:shadow-lg">
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    <span>Read More</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right Side - Image Display */}
          <div className="relative h-full">
            <div className="w-full h-[400px] bg-gradient-to-br from-yellow-50 to-gray-50 rounded-3xl overflow-hidden shadow-2xl transition-all duration-700">
              {sections.map((section, index) => (
                <img 
                  key={section.id}
                  src={section.image}
                  alt={section.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out transform ${
                    activeSection === index
                      ? 'opacity-100 scale-100 rotate-0'
                      : 'opacity-0 scale-95 rotate-2'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnergySection;