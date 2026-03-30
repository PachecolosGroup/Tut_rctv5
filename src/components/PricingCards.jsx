import React from "react";
import "./Pricing.css";
import { Link } from "react-router-dom";

function PricingCards() {
  return (
    <div className="pricing">
      <div className="card-container">
        <div className="card">
          <h3> - BasicNana -</h3>
          <span className="bar"></span>
          <p className="btc">1 Banana</p>
          <p>- 10 Days -</p>
          <p>- 2 GB Storage -</p>
          <p>- 10 Emails -</p>
          <p>- 100 GB Bandwidth -</p>
          <a href="/contact" className="btn">
            Monkey Us
          </a>
        </div>
        <div className="card">
          <h3> - MediumcNana -</h3>
          <span className="bar"></span>
          <p className="btc">2 Banana</p>
          <p>- 10 Days -</p>
          <p>- 3 GB Storage -</p>
          <p>- 20 Emails -</p>
          <p>- 300 GB Bandwidth -</p>
          <a href="/contact" className="btn">
            Monkey Us
          </a>
        </div>
        <div className="card">
          <h3> - LargeNana -</h3>
          <span className="bar"></span>
          <p className="btc">3 Banana</p>
          <p>- 10 Days -</p>
          <p>- 3 GB Storage -</p>
          <p>- 20 Emails -</p>
          <p>- 300 GB Bandwidth -</p>
          <a href="/contact" className="btn">
            Monkey Us
          </a>
        </div>
      </div>
    </div>
  );
}

export default PricingCards;
