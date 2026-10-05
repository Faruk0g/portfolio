// src/components/Skills.jsx
import { CreditCard, Palette, PencilRuler, Building2 } from "lucide-react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaPython,
} from "react-icons/fa";
import {
  SiSupabase,
  SiTailwindcss,
  SiNextdotjs,
  SiTypescript,
  SiExpress,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { skills, learning } from "../data/portfolio";
import "./Skills.css";

const icons = {
  html: FaHtml5,
  css: FaCss3Alt,
  js: FaJs,
  react: FaReact,
  node: FaNodeJs,
  express: SiExpress,
  supabase: SiSupabase,
  git: FaGitAlt,
  tailwind: SiTailwindcss,
  vscode: VscVscode,
  paystack: CreditCard,
  autocad: PencilRuler,
  revit: Building2,
  next: SiNextdotjs,
  ts: SiTypescript,
  python: FaPython,
  uiux: Palette,
};

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container skills__grid">
        {/* left: tech tiles */}
        <div>
          <span className="pill">My Skills</span>
          <h2>Technologies I work with</h2>
          <p className="skills__intro">
            I'm constantly learning and improving. From building web apps to
            electrical design and installation drawings, here are the tools I'm
            comfortable with (and the ones I'm currently learning).
          </p>

          <ul className="skills__tiles">
            {skills.map(({ key, label, color }) => {
              const Icon = icons[key];
              return (
                <li key={key} className="card skills__tile">
                  <Icon size={28} color={color} />
                  <span>{label}</span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* right: currently learning */}
        <aside className="card skills__learning">
          <h3>Currently Learning</h3>
          <ul>
            {learning.map(({ key, label }) => {
              const Icon = icons[key];
              return (
                <li key={key}>
                  <span className="skills__learning-icon">
                    <Icon size={16} />
                  </span>
                  {label}
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </section>
  );
}
