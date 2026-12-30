import React from "react";
import Hero from "../components/home/Hero";
import CompanyIntroduction from "../components/home/CompanyIntroduction";
import ServicesOverview from "../components/home/ServicesOverview";
import WhyChooseUs from "../components/home/WhyChooseUs";
import HowItWorks from "../components/home/HowItWorks";
import Testimonials from "../components/home/Testimonials";
import QuoteCTA from "../components/home/QuoteCTA";
const Home = () => {
  return (
    
      <>
        <Hero />
        <CompanyIntroduction />
        <ServicesOverview />
        <WhyChooseUs />
        <HowItWorks />
        <Testimonials />
        <QuoteCTA />
      </>
    
  );
};

export default Home;
