import "../Components.css";
import my_img from "../assets/i.png";
import signature from "../assets/signature.png"
import resume from "../assets/saket-3.pdf"

import {
  FiBriefcase,
  FiFolder,
  FiTrendingUp,
  FiHeadphones,
  FiDownload
} from "react-icons/fi";

function About() {
  return (
    <section className="about" id="about">

      <div className="about-container">

        {/* LEFT IMAGE */}

        <div className="about-right">

        <div className="about-bg"></div>
                  <div className="about-image-box">
                      <img
                          src={my_img}
                          alt="About"
                          className="about-image"
                      />

                      <img src={signature} 
                      alt="sign"
                      className="about-signature"
                       />
                  </div>
          <div className="experience-card">

            <h3>2+</h3>
            <p>Years Learning</p>

          </div>

          <div className="project-card">

            <h3>25+</h3>
            <p>Projects</p>

          </div>

        </div>

        {/* RIGHT CONTENT */}

        <div className="about-left">

          <div className="about-badge">
            ✨ About Me
          </div>

          <h2 className="about-title">
            Crafting Beautiful Websites
            <span> With Purpose</span>
          </h2>

          <p className="about-description">

            I'm a passionate frontend developer who enjoys
            creating modern, responsive and high-performance
            websites with attention to detail. Every project
            is designed with user experience, speed and clean
            design in mind.

          </p>

          <div className="about-features">

            <div className="about-feature">

              <FiBriefcase className="about-feature-icon"/>

              <div className="about-feature-text">

                <h4>Experience</h4>

                <p>2+ Years Learning</p>

              </div>

            </div>

            <div className="about-feature">

              <FiFolder className="about-feature-icon"/>

              <div className="about-feature-text">

                <h4>Projects</h4>

                <p>25+ Completed</p>

              </div>

            </div>

            <div className="about-feature">

              <FiTrendingUp className="about-feature-icon"/>

              <div className="about-feature-text">

                <h4>Quality</h4>

                <p>100% Responsive</p>

              </div>

            </div>

            <div className="about-feature">

              <FiHeadphones className="about-feature-icon"/>

              <div className="about-feature-text">

                <h4>Support</h4>

                <p>Quick Response</p>

              </div>

            </div>

          </div>

          <a
            href={resume}
            download="Saket_Resume.pdf"
            className="primary-btn"
          >

            Download Resume

            <FiDownload/>

          </a>

        </div>

      </div>

    </section>
  );
}

export default About;