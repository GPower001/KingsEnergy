import React, { useState, useEffect } from 'react';
import heroImage1 from '../assets/HeroImage.png';
import heroImage2 from '../assets/HeroImage1.png';

const HeroSection = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const images = [heroImage1, heroImage2];

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, []); // Empty dependency array - runs once on mount

  const handleImageChange = (direction) => {
    if (isTransitioning) return;
    
    setIsTransitioning(true);
    
    if (direction === 'next') {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    } else {
      setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    }
    
    setTimeout(() => {
      setIsTransitioning(false);
    }, 500);
  };

  return (
    <section className="relative w-screen min-h-screen overflow-hidden m-0 p-0 left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
      {/* Background Images with Right-to-Left Transition */}
      <div className="absolute inset-0 z-0">
        {images.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-transform duration-700 ease-in-out ${
              index === currentImageIndex
                ? 'translate-x-0'
                : index < currentImageIndex
                ? '-translate-x-full'
                : 'translate-x-full'
            }`}
          >
            <img 
              src={img} 
              alt={`Battery Hero ${index + 1}`} 
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Image Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-3">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              if (!isTransitioning) {
                setCurrentImageIndex(index);
              }
            }}
            className={`rounded-full transition-all duration-300 ${
              index === currentImageIndex
                ? 'bg-base-100 w-8 h-3'
                : 'bg-base-100/50 hover:bg-base-100/80 w-3 h-3'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Desktop Navigation Arrows */}
      <button 
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 btn btn-circle btn-ghost bg-base-100/20 hover:bg-base-100/40 border-none text-base-100 hidden lg:flex"
        onClick={() => handleImageChange('prev')}
        disabled={isTransitioning}
        aria-label="Previous slide"
      >
        ❮
      </button>
      <button 
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 btn btn-circle btn-ghost bg-base-100/20 hover:bg-base-100/40 border-none text-base-100 hidden lg:flex"
        onClick={() => handleImageChange('next')}
        disabled={isTransitioning}
        aria-label="Next slide"
      >
        ❯
      </button>
    </section>
  );
};

export default HeroSection;