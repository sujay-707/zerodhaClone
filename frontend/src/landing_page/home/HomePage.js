import React from "react";
import Hero from "./Hero";
import Awards from "./Awards";
import Stats from "./Stats";
import Pricing from "./Pricing";
import Education from "./Education";
import OpenAccount from "../OpenAccount";
import ProductsPage from "../products/ProductPage";

function HomePage() {
  return (
    <h1>

      <Hero />
      <Awards />
      <Stats />
      <Pricing />
      <ProductsPage/>
      <Education />
      <OpenAccount />
   
    </h1>
  );
}

export default HomePage;
