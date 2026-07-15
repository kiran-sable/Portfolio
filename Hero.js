import React from "react";
import "./Hero.css";

import profile from "./kiran.jpg.jpeg";


const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-left">
        <p className="hello">👋 Hello, I'm</p>

        <h1>
          Kiran <span>Shinde</span>
        </h1>

        <h2>Java Full Stack Developer</h2>


          <p className="description">
   I build modern, scalable, and high-performance web and mobile
  applications that solve real-world problems. I specialize in creating
  responsive user interfaces, secure backend systems, and seamless
  digital experiences.
</p>

<p className="hero-role">
  Java Full Stack Developer • App Developer • Problem Solver
</p>

<div className="hero-tech">
  <span>React</span>
  <span>Java</span>
  <span>Spring Boot</span>
  <span>MySQL</span>
  <span>Android</span>
</div>


        <div className="hero-buttons">
          <a href="#projects" className="btn">
            See my work
          </a>

            <a href="mailto:kiranshinde0307@gmail.com" className="btn">
                  Email
            </a>

        </div>

      </div>

      <div className="hero-right">
        <div className="image-box">
          <img src={profile} alt="Kiran Shinde" />
        </div>
      </div>
      
    </section>
  );
};

export default Hero;
