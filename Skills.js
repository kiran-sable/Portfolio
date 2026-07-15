import React from "react";
import "./Skills.css";

import {
  FaReact,
  FaJava,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaBootstrap,
} from "react-icons/fa";

import {
  SiJavascript,
  SiSpringboot,
  SiMysql,
  SiPostman,
  SiRedux,
  SiFirebase,
  SiFlutter,
  SiDart,
  SiAndroid,
} from "react-icons/si";

const skills = [
  { icon: <FaReact />, color: "#61DBFB" },
  { icon: <FaJava />, color: "#F89820" },
  { icon: <SiSpringboot />, color: "#6DB33F" },
  { icon: <SiJavascript />, color: "#F7DF1E" },
  { icon: <FaHtml5 />, color: "#E34F26" },
  { icon: <FaCss3Alt />, color: "#1572B6" },
  { icon: <FaBootstrap />, color: "#7952B3" },
  { icon: <SiRedux />, color: "#764ABC" },
  { icon: <SiMysql />, color: "#00758F" },
  { icon: <FaGitAlt />, color: "#F05032" },
  { icon: <FaGithub />, color: "#ffffff" },
  { icon: <SiPostman />, color: "#FF6C37" },
  { icon: <SiFirebase />, color: "#FFCA28" },
  { icon: <SiFlutter />, color: "#02569B" },
  { icon: <SiDart />, color: "#0175C2" },
  { icon: <SiAndroid />, color: "#3DDC84" },
];

const Skills = () => {
  return (
    <section className="skills" id="skills">
      <div className="skills-container">

        <span className="section-tag">MY SKILLS</span>

        <h2>Tech Stack</h2>

        <p className="skills-text">
          Technologies I use to build fast, scalable web and mobile
          applications.
        </p>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <div
                className="skill-icon"
                style={{ color: skill.color }}
              >
                {skill.icon}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;