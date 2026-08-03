import "../Components.css";

import {
  FiMonitor,
  FiSend,
  FiEdit3,
  FiGlobe,
  FiSettings,
  FiArrowUpRight,
} from "react-icons/fi";

function Services() {
  return (
    <section className="services" id="services">

      <div className="services-container">

        {/* Heading */}

        <div className="services-heading">

          <span className="services-badge">
           ✨ What I Can do for you
          </span>

          <div className="services-title-row">

            <h2 className="services-title">
              My Services
            </h2>

            <span className="services-line"></span>

          </div>

        </div>

        {/* Cards */}

        <div className="services-grid">

          {/* Card 1 */}

          <div className="service-card">

            <div className="service-icon purple">
              <FiMonitor />
            </div>

            <h3>Business Websites</h3>

            <p>
              Professional websites to build trust and attract
              more customers.
            </p>

            <button className="service-arrow">
              <FiArrowUpRight />
            </button>

          </div>

          {/* Card 2 */}

          <div className="service-card">

            <div className="service-icon lavender">
              <FiSend />
            </div>

            <h3>Landing Pages</h3>

            <p>
              High converting landing pages for your
              products or services.
            </p>

            <button className="service-arrow">
              <FiArrowUpRight />
            </button>

          </div>

          {/* Card 3 */}

          <div className="service-card">

            <div className="service-icon green">
              <FiEdit3 />
            </div>

            <h3>Website Redesign</h3>

            <p>
              Modern and responsive redesign
              for your existing website.
            </p>

            <button className="service-arrow">
              <FiArrowUpRight />
            </button>

          </div>

          {/* Card 4 */}

          <div className="service-card">

            <div className="service-icon orange">
              <FiGlobe />
            </div>

            <h3>Domain & Hosting</h3>

            <p>
              I help you buy the best domain and
              hosting for your website.
            </p>

            <button className="service-arrow">
              <FiArrowUpRight />
            </button>

          </div>

          {/* Card 5 */}

          <div className="service-card">

            <div className="service-icon pink">
              <FiSettings />
            </div>

            <h3>Maintenance</h3>

            <p>
              Regular updates, backups and
              support to keep your website running.
            </p>

            <button className="service-arrow">
              <FiArrowUpRight />
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Services;