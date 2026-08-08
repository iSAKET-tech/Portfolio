import "../Components.css";
import { FaArrowRight } from "react-icons/fa";
import logo from "../assets/logo.png"

function Navbar() {
  return ( 
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <div className="logo">
          <img src={logo} alt="logo" className="logo-image"/>

          <div className="logo-text">
            <h3>SAKET</h3>
            <p>Web Developer</p>
          </div>
        </div>

        {/* Navigation */}
        <nav>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#portfolio">Portfolio</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#review">Reviews</a></li>
           
          </ul>
        </nav>

        {/* Button */}
        <a
          href={`https://wa.me/+917250696959?text=${encodeURIComponent(
            "Hi Saket, I visited your portfolio and I'd like to talk about a project."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="talk-btn"
        >
          Let's Talk
          <FaArrowRight />
        </a>

      </div>
    </header>
  );
}

export default Navbar;