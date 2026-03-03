// src/components/ProductsSection.jsx
import React, { useState, useEffect } from 'react';
import product1 from '../assets/Product1.png';
import product2 from '../assets/Product2.png';
import product3 from '../assets/Product3.png';

const ProductsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const slides = [
    {
      id: 0,
      image: product1,
      mainProduct: {
        title: "Colloidal Energy Storage Battery",
        description: "Household energy storage (combined with photovoltaics), industrial and commercial energy storage (using peak valley electricity price difference arbitrage as a backup power source)"
      },
      bottomLabel: "Colloidal Energy Storage Battery"
    },
    {
      id: 1,
      image: product2,
      mainProduct: {
        title: "Energy Storage Lithium Battery",
        description: "Advanced lithium battery technology for residential and commercial energy storage solutions"
      },
      bottomLabel: "Energy Storage Lithium Battery"
    },
    {
      id: 2,
      image: product3,
      mainProduct: {
        title: "Inverter",
        description: "High-efficiency inverters for seamless energy conversion and distribution"
      },
      bottomLabel: "Inverter"
    },
    {
      id: 3,
      image: product1,
      mainProduct: {
        title: "Off Grid System",
        description: "Complete off-grid energy solutions for independence and reliability"
      },
      bottomLabel: "Off Grid System"
    }
  ];

  const bottomProducts = [
    "Colloidal Energy Storage Battery",
    "Energy Storage Lithium Battery",
    "Inverter",
    "Off Grid System"
  ];

  // Auto-slide every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      
      setTimeout(() => {
        setIsTransitioning(false);
      }, 700);
    }, 4000);
    
    return () => clearInterval(interval);
  }, [slides.length]);

  const handleSlideChange = (index) => {
    if (isTransitioning) return;
    
    setIsTransitioning(true);
    setCurrentSlide(index);
    
    setTimeout(() => {
      setIsTransitioning(false);
    }, 700);
  };

  const handleProductClick = (index) => {
    handleSlideChange(index);
  };

  return (
    <section className="w-full min-h-screen relative overflow-hidden">
      {/* Slides Container - Full Screen */}
      <div className="relative w-full min-h-screen">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 w-full min-h-screen transition-opacity duration-1000 ease-in-out ${
              currentSlide === index
                ? 'opacity-100 z-10'
                : 'opacity-0 z-0'
            }`}
          >
            {/* Background Image - Full Screen */}
            <div className="relative w-full h-screen">
              <img
                src={slide.image}
                alt={slide.mainProduct.title}
                className="w-full h-full object-cover"
              />
              
              {/* Dark Overlay for better text visibility */}
              <div className="absolute inset-0 bg-black/20"></div>

              {/* Content Overlay */}
              <div className="absolute inset-0 z-10">
                {/* Header - Top Center */}
                <div className="text-center pt-12 md:pt-16 px-6">
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-wide">
                    OUR PRODUCTS
                  </h2>
                  <p className="text-base md:text-lg lg:text-xl text-white/90">
                    We provide energy storage services to 500,000+ customers worldwide.
                  </p>
                </div>

                {/* Main Product Info - Left Side with Slide-up Animation - MOVED UPWARD */}
                <div 
                  className={`absolute top-1/3 -translate-y-1/2 left-8 md:left-16 lg:left-24 max-w-lg transition-all duration-1000 ease-out ${
                    currentSlide === index && !isTransitioning
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-32'
                  }`}
                >
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">
                    {slide.mainProduct.title}
                  </h3>
                  
                  <p className="text-sm md:text-base text-white/90 mb-6 leading-relaxed">
                    {slide.mainProduct.description}
                  </p>

                  <button className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-black text-white px-5 py-2.5 rounded-full hover:from-yellow-500 hover:to-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 group text-sm">
                    <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">→</span>
                    <span className="font-medium">Read More</span>
                  </button>
                </div>

                {/* Bottom Product Labels Bar */}
                <div className="absolute bottom-0 left-0 right-0 bg-white/10 border-t border-white/20">
                  <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/20">
                    {bottomProducts.map((product, idx) => (
                      <div
                        key={idx}
                        onClick={() => handleProductClick(idx)}
                        className={`px-6 py-8 md:px-8 md:py-10 transition-all duration-500 cursor-pointer ${
                          currentSlide === idx
                            ? 'bg-gradient-to-r from-yellow-400/30 to-black/30 border-t-4 border-yellow-400'
                            : 'text-white hover:bg-white/5'
                        }`}
                      >
                        <h4 className={`text-lg md:text-xl lg:text-2xl font-bold leading-tight transition-all duration-500 ${
                          currentSlide === idx
                            ? 'text-white scale-105'
                            : 'text-white/80'
                        }`}>
                          {product}
                        </h4>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductsSection;