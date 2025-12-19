import React from "react";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import "./../styles/Projects.css"; 

const ProjectCard = ({ project }) => (
    <div className="project-card">
        <h2>{project.name}</h2>
        <p className="project-tagline">{project.tagline}</p>
        <div className="tech-stack">
            {project.tech.map(tech => (
                <span key={tech} className="tech-badge">{tech}</span>
            ))}
        </div>
        <p className="project-description">{project.description}</p>
        <div className="project-links">
            <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="project-btn primary-link">
                <FaExternalLinkAlt /> View Live
            </a>
            <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="project-btn secondary-link">
                <FaGithub /> GitHub
            </a>
        </div>
    </div>
);

function Projects() {
    const myProjects = [
        { 
            name: "E-Commerce REST API", 
            tagline: "Scalable backend using Node.js and PostgreSQL.",
            tech: ["Node.js", "Express", "PostgreSQL", "Sequelize"], 
            description: "Developed a secure API implementing complex relationships, JWT authentication, and pagination for high-volume transactions.",
            liveLink: "#",
            githubLink: "#"
        },
        { 
            name: "Parking Lot Management", 
            tagline: "Full-stack web app to manage parking lots efficiently.",
            tech: ["React", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"], 
            description: "Implemented a full-stack system with admin dashboard, user bookings, and dynamic slot management.",
            liveLink: "#",
            githubLink: "#"
        },
        { 
            name: "MealDB App", 
            tagline: "Recipe search app using MealDB API.",
            tech: ["React", "JavaScript", "CSS", "API"], 
            description: "Created a user-friendly interface to search, filter, and view recipes dynamically using MealDB API.",
            liveLink: "#",
            githubLink: "#"
        },
        { 
            name: "Portfolio Website", 
            tagline: "Personal portfolio showcasing projects and skills.",
            tech: ["React", "Vite", "Tailwind CSS", "JavaScript"], 
            description: "Developed a modern, responsive portfolio with sections for projects, skills, and contact form.",
            liveLink: "#",
            githubLink: "#"
        }
    ];

    return (
        <div className="projects-container">
            <h1 className="section-title">My Projects</h1>
            <p className="subtitle">Showcasing my full-stack expertise and problem-solving abilities.</p>
            <div className="projects-grid">
                {myProjects.map((project, index) => (
                    <ProjectCard key={index} project={project} />
                ))}
            </div>
        </div>
    );
}

export default Projects;
