// src/components/Journey.jsx
import { useState } from "react";
import { Code2, Rocket, Laptop } from "lucide-react";
import { journey } from "../data/portfolio";
import "./Journey.css";

const icons = { code: Code2, rocket: Rocket, laptop: Laptop };

function JourneyCard({ item }) {
  const [open, setOpen] = useState(false);
  const Icon = icons[item.icon];

  return (
    <article className="card journey__card">
      <span className="journey__icon">
        <Icon size={20} />
      </span>

      <h3>{item.title}</h3>
      <time>{item.date}</time>

      <p>{open ? item.body : item.excerpt}</p>

      <button className="journey__more" onClick={() => setOpen(!open)}>
        {open ? "Show less" : "Read more"} <span>{open ? "↑" : "→"}</span>
      </button>
    </article>
  );
}

export default function Journey() {
  return (
    <section id="journey" className="journey">
      <div className="container">
        <span className="pill">My Journey</span>
        <h2>Learning, building, growing</h2>
        <p className="journey__intro">
          A little glimpse into my journey: my progress, thoughts and updates.
        </p>

        <div className="journey__grid">
          {journey.map((item) => (
            <JourneyCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
