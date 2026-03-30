import React from "react";
import { Link } from "react-router-dom";
import "./TrainingCom.css";
import Pod from "../assets/noTime.jpg";
import Vez from "../assets/venecuela.jpg";

function TrainingCom() {
  return (
    <div className="training">
      <div className="left">
        <h1>Monkey-ning</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam minima
          quam nihil.
        </p>
        <Link to="/contact">
          <button className="btn">Contact</button>
        </Link>
      </div>
      <div className="right">
        <div className="img-container">
          <div className="image-stack top">
            <img src={Pod} alt="Training" className="img" />
          </div>

          <div className="image-stack bottom">
            <img src={Vez} alt="Training" className="img" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrainingCom;
