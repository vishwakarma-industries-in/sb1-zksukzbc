import React from 'react';
import { Helmet } from 'react-helmet';
import HeroSection from '../components/home/HeroSection';
import FeaturesSection from '../components/home/FeaturesSection';
import PricingSection from '../components/home/PricingSection';
import ContactSection from '../components/home/ContactSection';

const HomePage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Vishwakarma AI - The Divine Architect of AI Solutions</title>
        <meta
          name="description"
          content="Experience the power of Indian innovation with Vishwakarma AI - your multilingual assistant for coding, writing, and knowledge queries."
        />
      </Helmet>
      <HeroSection />
      <FeaturesSection />
      <PricingSection />
      <ContactSection />
    </>
  );
};

export default HomePage;