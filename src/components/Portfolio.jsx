import { useState } from "react";
import "../Components.css";
import {
  FiArrowUpRight,
  FiSmile,
  FiBriefcase,
  FiAward,
  FiHeart,
} from "react-icons/fi";
import fitforge from "../assets/FitForge.png"


function Portfolio() {
  const projects = [
    {
      id: 1,
      title: "Business Website",
      subtitle: "Restaurant Website",
      category: "Business",
      image: "",
      live: "",
    },
    {
      id: 2,
      title: "FitForge",
      subtitle: "Fitness Landing Page",
      category: "Landing Pages",
      image: fitforge,
      live: "https://fit-forge-kappa-three.vercel.app/",
    },
    {
      id: 3,
      title: "Website Redesign",
      subtitle: "Dental Clinic Website",
      category: "Redesign",
      image: "",
      live: "",
    },
    {
      id: 4,
      title: "Portfolio Website",
      subtitle: "Personal Portfolio",
      category: "Others",
      image: "",
      live: "",
    },
    {
      id: 5,
      title: "Portfolio Website",
      subtitle: "Personal Portfolio",
      category: "Others",
      image: "",
      live: "",
    },
  ];

  const filters = [
    "All",
    "Business",
    "Landing Pages",
    "Redesign",
    "Others",
  ];

  const [activeFilter, setActiveFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((item) => item.category === activeFilter);

  const displayedProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, 4);

  const handleViewAll = () => {
    if (filteredProjects.length > 4) {
      setShowAll(!showAll);
    }
  };

  const stats = [
    {
      icon: <FiSmile />,
      number: "15+",
      text: "Happy Clients",
    },
    {
      icon: <FiBriefcase />,
      number: "25+",
      text: "Projects Done",
    },
    {
      icon: <FiAward />,
      number: "2+",
      text: "Years Experience",
    },
    {
      icon: <FiHeart />,
      number: "100%",
      text: "Client Satisfaction",
    },
  ];

  return (
    <section className="portfolio" id="portfolio">
      <div className="portfolio-container">

        <div className="portfolio-header">

          <div>

            <span className="portfolio-badge">
             ✨ PORTFOLIO
            </span>

            <div className="portfolio-title-row">
              <h2>Some Of My Recent Work
                
              </h2>
              <span className="portfolio-line"></span>
            </div>

          </div>

          <div className="portfolio-filters">

            {filters.map((filter) => (
              <button
                key={filter}
                className={
                  activeFilter === filter
                    ? "filter-btn active"
                    : "filter-btn"
                }
                onClick={() => {
                  setActiveFilter(filter);
                  setShowAll(false);
                }}
              >
                {filter}
              </button>
            ))}

          </div>
        </div>

        <div className="portfolio-grid">

          {displayedProjects.map((project) => (

            <div className="project2-card" key={project.id}>

              <div className="project2-image">

                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                  />
                ) : (
                  <div className="project-placeholder">
                    <h3>{project.title}</h3>
                  </div>
                )}

              </div>

              <div className="project-content">

                <div>

                  <h3>{project.title}</h3>

                  <p>{project.subtitle}</p>

                </div>

                <button
                  className="project-arrow"
                  disabled={!project.live}
                  onClick={() =>
                    project.live &&
                    window.open(project.live, "_blank")
                  }
                >
                  <FiArrowUpRight />
                </button>

              </div>

            </div>

          ))}

        </div>

        <div className="portfolio-view">

          <button
            className="primary-btn"
            onClick={handleViewAll}
          >
            {showAll ? "Show Less" : "View All Projects"}
          </button>

        </div>

        <div className="portfolio-stats">

          {stats.map((item, index) => (

            <div className="portfolio-stat" key={index}>

              <div className="stat-icon">
                {item.icon}
              </div>

              <div>

                <h3>{item.number}</h3>

                <p>{item.text}</p>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Portfolio;