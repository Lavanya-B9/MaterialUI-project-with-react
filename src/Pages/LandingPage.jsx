import React from "react";
import Navbar from "../Components/Navbar/Navbar";
import Hero from "../Components/Hero/Hero";
import AccordionComp from "../Components/Accordion/AccordionComp";
import CardDisplay from "../Components/CardsSection/CardDisplay";
import MainTab from "../Components/TabsSection/MainTab";
import MainChart from "../Components/Charts/MainChart";

const LandingPage = ({ mode, setMode }) => {
  return (
    <>
      <Navbar mode={mode} setMode={setMode} />
      <Hero />
      <AccordionComp />
      <CardDisplay />
      <MainTab />
      <MainChart />
    </>
  );
};

export default LandingPage;
