import React from "react";
import "./Training.css";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Heroimg from "../components/Heroimg";
import TrainingCom from "./TrainingCom";

function Training() {
  return (
    <div>
      <Navbar />
      <Heroimg heading="Training" text="Pre-banana kung fu training" />
      <TrainingCom />
      <Footer />
    </div>
  );
}

export default Training;
