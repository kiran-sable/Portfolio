import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">

        <div className="about-left">
          <span className="section-tag">ABOUT ME</span>

          <h2>
            Passionate <span>Java Full Stack</span> Developer
          </h2>

          <p>
            I'm <strong>Kiran Shinde</strong>, a Java Full Stack Developer who
            enjoys building scalable, responsive, and user-friendly web
            applications. I specialize in React.js, Java, Spring Boot, REST APIs,
            and MySQL to create complete end-to-end solutions.
          </p>

          <p>
            I enjoy solving real-world problems, learning new technologies, and
            building digital products that make a real impact.
          </p>

          <a href="#projects" className="about-btn">
            View My Projects →
          </a>
        </div>

        <div className="about-right">

          <div className="stat-card">
            <h3>2+</h3>
            <p>Years Experience</p>
          </div>

          <div className="stat-card">
            <h3>10+</h3>
            <p>Projects Built</p>
          </div>

          <div className="stat-card">
            <h3>10+</h3>
            <p>Technologies</p>
          </div>

          <div className="stat-card">
            <h3>100%</h3>
            <p>Passion to Learn</p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;