// src/components/Contact.jsx
import { Mail, Send } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { profile } from "../data/portfolio";
import "./Contact.css";

export default function Contact() {
  const links = [
    {
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
      Icon: Mail,
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/olowoeyo-faruq",
      href: profile.linkedin,
      Icon: FaLinkedinIn,
    },
    {
      label: "GitHub",
      value: profile.github.replace("https://", ""),
      href: profile.github,
      Icon: FaGithub,
    },
  ];

  return (
    <section id="contact" className="contact">
      <div className="container contact__grid">
        <div className="contact__copy">
          <span className="contact__pill">Get In Touch</span>
          <h2>Let's work together</h2>
          <p>
            Have a project in mind, a collaboration idea, or just want to say
            hi? Feel free to reach out. I'd love to hear from you.
          </p>
        </div>

        <ul className="contact__links">
          {links.map(({ label, value, href, Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noreferrer">
                <Icon size={20} />
                <div>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              </a>
            </li>
          ))}
        </ul>

        <a
          href={`mailto:${profile.email}?subject=Project%20enquiry`}
          className="contact__btn"
        >
          Send a Message <Send size={15} />
        </a>
      </div>
    </section>
  );
}
