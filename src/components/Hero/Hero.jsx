
import Button from "../Button/Button";
import "./Hero.css";

import heroBackground from "../../assets/images/hero-background.jpg";
import heroMountain from "../../assets/images/hero-mountain.svg";
import facebook from "../../assets/images/facebook.svg";
import fb from "../../assets/images/fb-s 1.svg";
import globe from "../../assets/images/globe 1.svg";
import linkedin from "../../assets/images/in-s 1.svg";
import instagram from "../../assets/images/insta-s 1.svg";
import twitter from "../../assets/images/twitter.svg";
import youtube from "../../assets/images/youtube-s 1.svg";

function Hero() {
  return (
    <div className="hero-wrapper">
      <section className="hero" id="frame-1710">
        <img
          src={heroBackground}
          alt=""
          className="hero-background"
        />

        <div className="hero-mountain-track">
         <img src={heroMountain} alt="" />
         <img src={heroMountain} alt="" />
        </div>

        <div className="hero-content">
          <h1 className="hero-title">Overview</h1>

          <Button className="hero-button">
            Download PDF
          </Button>
        </div>

        <div className="hero-social-wrapper">
          <div className="hero-social-icons">
            <img src={facebook} alt="Facebook" />
            <img src={fb} alt="Facebook" />
            <img src={globe} alt="Website" />
            <img src={linkedin} alt="LinkedIn" />
            <img src={instagram} alt="Instagram" />
            <img src={twitter} alt="Twitter" />
            <img src={youtube} alt="YouTube" />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Hero;
