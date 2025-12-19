import React from "react";
import "./../styles/About.css";

const skills = [
  "React", "Node.js", "Express", "PostgreSQL", 
  "JavaScript (ES6+)", "HTML5 & CSS3", "Tailwind CSS", 
  "Java", "Git & GitHub", "REST APIs", 
];

const achievements = [
  "Built Parking Lot Management System with full-stack functionality.",
  "Developed MealDB App using external APIs for dynamic recipe search.",
  "Created personal portfolio website using React, Vite, and Tailwind CSS."
];

function About() {
  return (
    <div className="about-container">
      <h1 className="section-title">Who I Am & What I Do</h1>
      
      <div className="about-content">
        <p className="summary-text">
          I am a <strong>3rd-year Computer Science Engineering student</strong> with a deep-seated passion for transforming complex ideas into functional, scalable, and beautifully designed full-stack web applications.
        </p>
        <p className="summary-text">
          My curiosity drives me to dive into <strong>robust backend architectures</strong> and leverage cutting-edge frontend libraries. I thrive on solving complex problems and creating efficient systems that deliver value.
        </p>
      </div>

      <h2 className="skill-heading">Core Technical Skills</h2>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <span key={index} className="skill-badge">{skill}</span>
        ))}
      </div>

      <h2 className="interest-heading">Learning & Interests</h2>
      <p className="interest-text">
        Beyond the core stack, I am actively exploring projects involving <strong>AI/Machine Learning</strong> and <strong>IoT</strong> to broaden my perspective. I am a firm believer in clean code, continuous learning, and effective teamwork.
      </p>

      <h2 className="education-heading">Education</h2>
      <div className="education-content">
        <p>B.Tech in Computer Science Engineering (3rd Year)</p>
        <p>SRM University, India</p>
        <p>Relevant Coursework: Data Structures, Algorithms, Web Development, Databases</p>
      </div>

      <h2 className="achievement-heading">Projects & Achievements</h2>
      <ul className="achievements-list">
        {achievements.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      
    </div>
  );
}

export default About;
