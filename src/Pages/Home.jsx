// src/pages/Home.jsx
import React from 'react';
import HeroSection from '../components/Hero';
import EnergySection from '../components/EnergySection';
import ProductsSection from '../components/ProductsSection';
import EnergyStorageHero from '../components/EnergyStorageHero';

const Home = () => {
  return (
    <>
      <HeroSection />
      <EnergySection />
      <ProductsSection />
      <EnergyStorageHero />
      {/* Add more home page sections here */}
    </>
  );
};

export default Home;