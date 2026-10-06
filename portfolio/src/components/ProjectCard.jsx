// src/components/ProjectCard.jsx
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { publicUrl } from "../data/portfolio";

export default function ProjectCard({ project }) {
  const { slug, title, description, image, tags } = project;

  return (
    <article className="card project-card">
      <div className="project-card__img">
        <img src={publicUrl(image)} alt={title} loading="lazy" />
      </div>

      <div className="project-card__body">
        <h3>{title}</h3>
        <p>{description}</p>

        <ul className="project-card__tags">
          {tags.map((tag) => (
            <li key={tag} className="pill">
              {tag}
            </li>
          ))}
        </ul>

        <Link to={`/projects/${slug}`} className="project-card__link">
          View Project <ArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
}
