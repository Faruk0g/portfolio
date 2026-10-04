// src/components/FeaturedProjects.jsx
import { ArrowRight } from "lucide-react";
import { profile, projects } from "../data/portfolio";
import ProjectCard from "./ProjectCard";
import "./FeaturedProjects.css";

export default function FeaturedProjects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="projects__head">
          <div>
            <span className="pill">Featured Projects</span>
            <h2>Things I've built</h2>
          </div>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="projects__all"
          >
            View all projects <ArrowRight size={14} />
          </a>
        </div>

        <div className="projects__grid">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
