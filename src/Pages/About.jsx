// src/pages/About.jsx
import React from 'react';
import AboutHero from '../components/AboutHero';
import CompanyProfile from '../components/CompanyProfile';
import RDInnovation from '../components/RDInnovation';
import OurAdvantages from '../components/OurAdvantages';

const About = () => {
  return (
    <>
      <AboutHero />
      <CompanyProfile />
      <RDInnovation/>
      <OurAdvantages/>
    </>
  );
};

export default About;