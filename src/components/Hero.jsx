import "../Components.css";
import { FaArrowRight } from "react-icons/fa";
import {
    FiCheckCircle,
    FiPenTool,
    FiAward,
    FiSmartphone
} from "react-icons/fi"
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

                    <div className="hero-features">
                        <div className="feature">

                            
                         <FiCheckCircle className="feature-icon" />
                            <div className="feature-text">
                                <span>Fast Delivery</span>
                                <p>Delivered on time</p>
                            </div>

                        </div>

                            <div className="feature">
                                <FiPenTool className="feature-icon" />

                                <div className="feature-text">
                                    <span>Modern Style</span>
                                    <p>Clean and Minimal</p>
                                </div>

                            </div>

                            <div className="feature">
                                <FiAward className="feature-icon" />

                                <div className="feature-text">
                                <span>Premium Quality</span>
                                <p>Pixel perfect UI</p>
                                </div>
                            </div>

                   

                        <div className="feature">
                            <FiSmartphone className="feature-icon" />

                            <div className="feature-text">
                                <span>Responsive Design</span>
                                <p>All Screen Sizes</p>

                            </div>
                        </div>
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