import React from "react";
import "./Projects.css";

// import vehicleQR from "./assets/vehicle-qr.jpg";
// import skillora from "./assets/skillora.jpg";
// import msj from "./assets/msjschool.jpg";
// import journal from "./assets/journal.jpg";

import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Vehicle QR System",
    // image: vehicleQR,
    description:
      "QR-based vehicle management system for secure access and tracking.",
    tech: ["React", "Spring Boot", "MySQL"],
    live: "#",
    github: "#",
  },

  {
    title: "Skillora",
    // image: skillora,
    description:
      "AI-powered learning platform with personalized courses and quizzes.",
    tech: ["React", "Java", "AI"],
    live: "#",
    github: "#",
  },

  {
    title: "MSJ School",
    // image: msj,
    description:
      "Modern school website with responsive design and dynamic content.",
    tech: ["React", "Firebase"],
    live: "https://msjschool.com",
    github: "#",
  },

  {
    title: "Digital Journaling",
    // image: journal,
    description:
      "Blogging platform for writing, organizing, and sharing articles.",
    tech: ["React", "Spring Boot", "MySQL"],
    live: "#",
    github: "#",
  },
];

const Projects = () => {
  return (
    <section className="projects" id="projects">

      <div className="projects-container">

        <span className="section-tag">
          MY WORK
        </span>

        <h2>Featured Projects</h2>

        <p className="project-text">
          A selection of projects showcasing my expertise in Java Full Stack
          Development, responsive UI, and scalable web applications.
        </p>

        <div className="project-grid">

          {projects.map((project, index) => (

            <div className="project-card" key={index}>

              <img src={project.image} alt={project.title} />

              <div className="project-content">

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="tech-stack">

                  {project.tech.map((tech, i) => (
                    <span key={i}>{tech}</span>
                  ))}

                </div>

                <div className="project-links">

                  <a href={project.live}>
                    <FaExternalLinkAlt />
                    Live
                  </a>

                  <a href={project.github}>
                    <FaGithub />
                    Code
                  </a>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Projects;