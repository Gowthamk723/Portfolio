import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa"; 
import "./../styles/Home.css";

function Home() {
  return (
    <div className="home-container">
      
      <h1>Hello, I'm <span className="highlight">Gowtham</span></h1>
      <h2>Full-Stack Developer | CSE Student</h2>
      
      <p className="description">
        I transform ideas into **robust, scalable, and user-friendly** web experiences, 
        specializing in the **PERN** (PostgreSQL, Express, React, Node) stack.
      </p>

      <div className="social-links">
        <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile">
            <FaGithub size={30} className="icon-link" />
        </a>
        <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile">
            <FaLinkedin size={30} className="icon-link" />
        </a>
        <a href="mailto:your.email@example.com" aria-label="Send Email">
            <FaEnvelope size={30} className="icon-link" />
        </a>
      </div>

      <div className="cta-group">
        <a href="/projects" className="btn primary-btn">View My Work</a>
        
        <a href="/contact" className="btn secondary-btn">Get In Touch</a>
      </div>
      
    </div>
  );
}

export default Home;