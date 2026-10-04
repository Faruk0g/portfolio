// src/components/Hero.jsx
import {
  Atom,
  Braces,
  LayoutTemplate,
  Smartphone,
  Puzzle,
  ArrowRight,
  Mail,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { profile, heroBadges } from "../data/portfolio";
import "./Hero.css";

const icons = {
  atom: Atom,
  braces: Braces,
  layout: LayoutTemplate,
  smartphone: Smartphone,
  puzzle: Puzzle,
};

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        {/* left: copy */}
        <div className="hero__copy">
          <span className="pill">{profile.role}</span>

          <h1>
            Hi, I'm <span>{profile.name}</span>
          </h1>

          <p className="hero__tagline">{profile.tagline}</p>
          <p className="hero__bio">{profile.bio}</p>

          <div className="hero__buttons">
            <a href="#projects" className="btn btn-dark">
              View My Projects <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn btn-outline">
              Get In Touch
            </a>
          </div>

          <div className="hero__socials">
            <a href={profile.github} target="_blank" rel="noreferrer">
              <FaGithub size={16} /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <FaLinkedinIn size={16} /> LinkedIn
            </a>
            <a href={`mailto:${profile.email}`}>
              <Mail size={16} /> Email
            </a>
          </div>
        </div>

        {/* right: photo + skill badges */}
        <div className="hero__visual">
          <div className="hero__photo">
            <img src={profile.avatar} alt={profile.fullName} />
          </div>

          <ul className="hero__badges">
            {heroBadges.map(({ label, icon }) => {
              const Icon = icons[icon];
              return (
                <li key={label} className="card">
                  <Icon size={18} />
                  {label}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
