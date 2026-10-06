// src/components/Resume.jsx
import { GraduationCap, Briefcase, Award, Download, Check } from "lucide-react";
import { resume, publicUrl } from "../data/portfolio";
import "./Resume.css";

export default function Resume() {
  return (
    <section id="resume" className="resume">
      <div className="container">
        <span className="pill">My Resume</span>
        <h2>Work Experience &amp; Education</h2>

        <div className="resume__grid">
          {/* left: timeline card */}
          <div className="card resume__main">
            <div className="resume__block">
              <h3>
                <GraduationCap size={18} /> Education
              </h3>
              {resume.education.map((e) => (
                <div key={e.degree} className="resume__item">
                  <strong>{e.degree}</strong>
                  <span>{e.school}</span>
                  <small>{e.period}</small>
                </div>
              ))}
            </div>

            <div className="resume__block">
              <h3>
                <Briefcase size={18} /> Experience
              </h3>
              {resume.experience.map((x) => (
                <div key={x.role} className="resume__item">
                  <strong>{x.role}</strong>
                  <span>{x.company}</span>
                  <small>{x.period}</small>
                  <ul>
                    {x.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* right: download + certifications */}
          <aside className="resume__side">
            <div className="card resume__download">
              <h3>Download My Resume</h3>
              <p>Get a detailed look at my experience, skills and education.</p>
              <a href={publicUrl(resume.file)} download className="btn btn-dark">
                <Download size={16} /> Download Resume (DOCX)
              </a>
            </div>

            <div className="card resume__certs">
              <h3>
                <Award size={18} /> Certifications &amp; Courses
              </h3>
              <ul>
                {resume.certifications.map(({ label, status }) => (
                  <li key={label}>
                    <Check size={15} />
                    <span>{label}</span>
                    <em>({status})</em>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
