import React from "react";

import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa"; 
import "./../styles/Contact.css";

function Contact() {
  return (
    <div className="contact-container">
      
      <h1 className="section-title">Get In Touch</h1>
      <p className="subtitle">I'm currently looking for new opportunities, and my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!</p>

      
      <div className="contact-info">
        <div className="info-item">
          <FaEnvelope size={24} className="info-icon" />
          <p>gowtham@gmail.com</p>
        </div>
        
        <div className="info-item">
          <FaMapMarkerAlt size={24} className="info-icon" />
          <p>Chennai, India</p>
        </div>
      </div>

      
      <div className="social-links">
        <a href="#" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile">
            <FaGithub size={30} className="social-icon" />
        </a>
        <a href="#" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile">
            <FaLinkedin size={30} className="social-icon" />
        </a>
      </div>

      <div className="form-wrapper">
        <h2 className="form-heading">Send a Quick Message</h2>
        
        
        <form className="contact-form">
          
          <input type="text" placeholder="Your Name" required/>
          <input type="email" placeholder="Your Email" required/>
          <textarea placeholder="Your Message" rows="6" required></textarea>
          <button type="submit" className="send-btn">Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;