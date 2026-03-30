import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Heroimg from "../components/Heroimg";
import PricingCards from "../components/PricingCards";

function Pricing() {
  return (
    <div>
      <Navbar />
      <Heroimg heading="PRICING" text="Discover our bananas." />
      <PricingCards />
      <Footer />
    </div>
  );
}

export default Pricing;
