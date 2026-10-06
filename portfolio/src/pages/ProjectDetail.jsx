// src/pages/ProjectDetail.jsx
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Navbar from "../components/Navbar";
import { projects, publicUrl } from "../data/portfolio";
import "./ProjectDetail.css";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  const [activeImg, setActiveImg] = useState(project?.image);

  // new project = scroll to top + reset the main image
  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveImg(project?.image);
  }, [slug]);

  if (!project) {
    return (
      <>
        <Navbar />
        <main className="container detail detail--empty">
          <h1>Project not found</h1>
          <Link to="/#projects" className="btn btn-dark">
            Back to Projects
          </Link>
        </main>
      </>
    );
  }

  const {
    title,
    subtitle,
    tags,
    live,
    github,
    overview,
    features,
    screenshots,
    image,
  } = project;
  const gallery = [{ label: "Preview", src: image }, ...screenshots];

  return (
    <>
      <Navbar />
      <main className="container detail">
        <a href={`${publicUrl("/")}#projects`} className="detail__back">
          <ArrowLeft size={15} /> Back to Projects
        </a>

        {/* header */}
        <header className="detail__head">
          <div>
            <h1>{title}</h1>
            <p>{subtitle}</p>
            <ul className="detail__tags">
              {tags.map((t) => (
                <li key={t} className="pill">
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="detail__links">
            {live && live !== "#" && (
              <a
                href={live}
                target="_blank"
                rel="noreferrer"
                className="btn btn-dark"
              >
                Live Demo <ArrowUpRight size={14} />
              </a>
            )}
            {github && github !== "#" && (
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                <FaGithub size={15} /> GitHub
              </a>
            )}
          </div>
        </header>

        {/* gallery + overview */}
        <div className="detail__grid">
          <div className="detail__gallery card">
            <div className="detail__main">
              <img src={publicUrl(activeImg)} alt={title} />
            </div>

            {gallery.length > 1 && (
              <ul className="detail__thumbs">
                {gallery.map(({ label, src }) => (
                  <li key={src}>
                    <button
                      className={activeImg === src ? "is-active" : ""}
                      onClick={() => setActiveImg(src)}
                      aria-label={`Show ${label}`}
                    >
                      <img src={publicUrl(src)} alt={label} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <aside className="detail__overview card">
            <h3>Project Overview</h3>
            <p>{overview}</p>

            <h4>Key Features</h4>
            <ul>
              {features.map((f) => (
                <li key={f}>
                  <Check size={15} />
                  {f}
                </li>
              ))}
            </ul>
          </aside>
        </div>

        {/* labelled screenshots */}
        {screenshots.length > 0 && (
          <section className="detail__shots">
            <h3>Project Screenshots</h3>
            <ul>
              {screenshots.map(({ label, src }) => (
                <li key={src}>
                  <div className="card detail__shot-img">
                    <img src={publicUrl(src)} alt={label} loading="lazy" />
                  </div>
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </>
  );
}
