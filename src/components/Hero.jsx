import "../Components.css";
import { FaArrowRight } from "react-icons/fa";
import heroImage from "../assets/side_bg.png"

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">

        {/* Left */}
        <div className="hero-left">

          <div className="hero-badge">
            ✨ Freelance Web Developer
          </div>

          <h1 className="hero-title">
            I Build Websites
            <br />
            That Help
            <br />
            <span>Business Grow</span>
          </h1>

          <p className="hero-description">
            I create modern, high-converting websites that help businesses
            stand out, attract more customers, and grow online with a premium
            digital experience.
          </p>

          <div className="hero-buttons">

            <a href="#portfolio" className="primary-btn">
              View My Work
              <FaArrowRight />
            </a>

          </div>

        </div>

        {/* Right */}

        <div className="hero-right">
          <img src={heroImage} 
          alt=" portfolio showcase"
          className="hero-image" />
        </div>

      </div>
    </section>
  );
}

export default Hero;