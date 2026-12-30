import React from 'react'
import CompanyBackground from "../components/about/CompanyBackground";
import MissionVision from "../components/about/MissionVision";
import OurValues from "../components/about/OurValues";
import OurStandards from "../components/about/OurStandards";
import TeamSection from "../components/about/TeamSection";

function About() {
  return (
    <>
      <CompanyBackground />
      <MissionVision />
      <OurValues />
      <OurStandards />
      <TeamSection />
    </>
  );
}

export default About;
