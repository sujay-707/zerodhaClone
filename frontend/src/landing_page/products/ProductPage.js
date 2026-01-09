import React from "react";
import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";

function ProductPage() {
  return (
    <div>
      <Hero />
      <RightSection
        imageURL="media/images/console.png"
        productName="Console"
        productDescription="The central dashboard for your Zerodha account with detailed reports and insights."
        learnMore="/console"
      />

      <LeftSection
        imageURL="media/images/kite.png"
        productName="Kite"
        productDescription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, and an elegant UI."
        tryDemo="/kite-demo"
        learnMore="/kite"
        googlePlay="media/images/googlePlayBadge.svg"
        appStore="media/images/appStoreBadge.svg"
      />

      <RightSection
        imageURL="media/images/console.png"
        productName="Console"
        productDescription="The central dashboard for your Zerodha account with detailed reports and insights."
        learnMore="/console"
      />

      <LeftSection
        imageURL="media/images/kite.png"
        productName="Kite"
        productDescription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, and an elegant UI."
        tryDemo="/kite-demo"
        learnMore="/kite"
        googlePlay="media/images/googlePlayBadge.svg"
        appStore="media/images/appStoreBadge.svg"
      />

      <p className="text-center fs-3">
        Want to know more about our technology stack? Check out the{" "}
        <a style={{ textDecoration: "none" }} href="#">
          Zerodha.tech{" "}
        </a>
        blog.
      </p>
      <Universe />
    </div>
  );
}

export default ProductPage;
