// src/pages/Home.jsx
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        {/* About, Skills, FeaturedProjects, Resume, Journey, Contact go here */}
      </main>
    </>
  );
}
