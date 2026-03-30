import React from "react";
import "./VideoStyles.css";
import { Link } from "react-router-dom";
import monkeyVideo from "../assets/monkeyVideos.mp4";

const Video = () => {
  return (
    <div className="hero">
      <video className="video_style" autoPlay loop muted id="video">
        <source src={monkeyVideo} type="video/mp4" />
      </video>

      <div className="content">
        <h1>Monkey - Travel Agency</h1>
        <p>Discover the universal Banana</p>

        <div>
          <Link to="/training" className="btn">
            Training
          </Link>
          <Link to="/contact" className="btn btn-light">
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Video;
