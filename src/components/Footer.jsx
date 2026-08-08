import { useState } from "react";
import "../Components.css";
import logo from "../assets/logo.png"
import {
  FiMail,
  FiMapPin,
  FiSend,
  FiArrowUp,
  FiHeart,
  FiChevronRight,
} from "react-icons/fi";
import { FaGithub, FaLinkedinIn, FaInstagram, FaTwitter, FaWhatsapp } from "react-icons/fa";

function Footer() {

  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const navLinks = [
    { label: "About Me", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "My Work", href: "#portfolio" },
    { label: "Pricing", href: "#pricing" },
    { label: "Reviews", href: "#review" },
    { label: "Contact", href: "#contact" },
  ];

  const serviceLinks = [
    { label: "Web Development", href: "#services" },
    { label: "Frontend Development", href: "#services" },
    { label: "UI/UX Design", href: "#services" },
    { label: "Full Stack Development", href: "#services" },
    { label: "Performance Optimization", href: "#services" },
    { label: "Responsive Design", href: "#services" },
  ];

  const socialLinks = [
    { icon: <FaGithub />, href: "https://github.com/iSAKET-tech", label: "GitHub" },
    { icon: <FaLinkedinIn />, href: "https://linkedin.com/in/saketkumar-tech", label: "LinkedIn" },
    { icon: <FaInstagram />, href: "https://instagram.com/_saket._07", label: "Instagram" },
    { icon: <FaTwitter />, href: "https://twitter.com/your-username", label: "Twitter" },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    // TODO: wire this up to your actual newsletter provider
    // (Mailchimp, ConvertKit, a backend endpoint, etc.)
    console.log("Subscribed email:", email);

    setSubscribed(true);
    setEmail("");

    setTimeout(() => setSubscribed(false), 3000);
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-top">

          {/* Brand */}

          <div className="footer-brand">

            <a
              href="#home"
              className="footer-logo"
              onClick={(e) => handleNavClick(e, "#home")}
            >
              <span className="footer-logo-icon"><img src={logo} alt="S" /></span>
              SAKET.
            </a>

            <p className="footer-about">
              I build modern, responsive and high-performance
              web applications that help businesses grow.
            </p>

            <div className="footer-socials">

              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="footer-social-icon"
                >
                  {social.icon}
                </a>
              ))}

            </div>

          </div>

          {/* Navigation */}

          <div className="footer-col">

            <h4 className="footer-heading">NAVIGATION</h4>

            <ul className="footer-links">

              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                  >
                    <FiChevronRight />
                    {link.label}
                  </a>
                </li>
              ))}

            </ul>

          </div>

          {/* Services */}

          <div className="footer-col">

            <h4 className="footer-heading">SERVICES</h4>

            <ul className="footer-links">

              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                  >
                    <FiChevronRight />
                    {link.label}
                  </a>
                </li>
              ))}

            </ul>

          </div>

          {/* Contact */}

          <div className="footer-col">

            <h4 className="footer-heading">CONTACT</h4>

            <ul className="footer-contact">

              <li>
                <a href="mailto:saketyaduvaanshi@gmail.com" className="footer-contact-item">
                  <span className="footer-contact-icon"><FiMail /></span>
                  saketyaduvaanshi@gmail.com
                </a>
              </li>

              <li>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Muzaffarpur,Bihar,India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-contact-item"
                >
                  <span className="footer-contact-icon"><FiMapPin /></span>
                  Muzaffarpur, Bihar, India
                </a>
              </li>

              <li>
                <a
                  href={`https://wa.me/+917250696959?text=${encodeURIComponent(
                    "Hi Saket, I visited your portfolio and I'd like to talk about a project."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-contact-item"
                >
                  <span className="footer-contact-icon whatsapp"><FaWhatsapp /></span>
                  Chat on WhatsApp
                </a>
              </li>

            </ul>

          </div>

          {/* Newsletter */}

          <div className="footer-col">

            <h4 className="footer-heading">NEWSLETTER</h4>

            <p className="footer-newsletter-text">
              Stay updated with my latest work and insights.
            </p>

            <form className="footer-newsletter-form" onSubmit={handleSubscribe}>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <button type="submit" className="footer-subscribe-btn">
                {subscribed ? "Subscribed!" : "Subscribe"}
                <FiSend />
              </button>

            </form>

          </div>

        </div>

        {/* Bottom bar */}

        <div className="footer-bottom">

          <p className="footer-copyright">
            © {new Date().getFullYear()} SAKET. All rights reserved.
          </p>

          <p className="footer-made-with">
            <FiHeart className="footer-heart" />
            Built with passion
          </p>

          <button className="footer-back-top" onClick={handleBackToTop}>
            Back to Top
            <span className="footer-back-top-icon">
              <FiArrowUp />
            </span>
          </button>

        </div>

      </div>
    </footer>
  );
}

export default Footer;