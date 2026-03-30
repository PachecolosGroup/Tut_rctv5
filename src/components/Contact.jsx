import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Heroimg from "../components/Heroimg";
import FormTyle from "../components/Form";

import "./Contact.css";

function Form() {
  return (
    <div>
      <Navbar />
      <Heroimg heading="Contact" text="Let's have a Monkey-chat" />
      <FormTyle />
      <Footer />
    </div>
  );
}

export default Form;
