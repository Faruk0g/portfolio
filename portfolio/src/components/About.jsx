// src/components/About.jsx
import { GraduationCap, MapPin, Heart, CircleCheck } from "lucide-react";
import { profile, about, goals, publicUrl } from "../data/portfolio";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container about__grid">
        {/* photo */}
        <div className="about__photo">
          <img
            src={publicUrl(about.photo)}
            alt="Programming and electrical design workspace"
          />
        </div>

        {/* text */}
        <div className="about__copy">
          <span className="pill">About Me</span>
          <h2>{about.heading}</h2>

          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}

          <ul className="about__facts">
            <li>
              <GraduationCap size={18} />
              <div>
                <strong>{about.degree.title}</strong>
                <span>{about.degree.school}</span>
              </div>
            </li>
            <li>
              <MapPin size={18} />
              <span>{profile.location}</span>
            </li>
            <li>
              <Heart size={18} />
              <span>
                <b>Interests:</b> {about.interests.join(", ")}
              </span>
            </li>
          </ul>
        </div>

        {/* goals */}
        <aside className="about__goals card">
          <h3>My Goals</h3>
          <ul>
            {goals.map((goal) => (
              <li key={goal}>
                <CircleCheck size={18} />
                {goal}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
