import { useEffect, useState } from "react";

function About() {
  const [projects, setProjects] = useState(0);
  const [clients, setClients] = useState(0);
  const [experience, setExperience] = useState(0);

  // Simple counter animation
  useEffect(() => {
    let projInterval = setInterval(() => {
      setProjects((prev) => (prev < 100 ? prev + 1 : prev));
    }, 20);

    let clientInterval = setInterval(() => {
      setClients((prev) => (prev < 50 ? prev + 1 : prev));
    }, 40);

    let expInterval = setInterval(() => {
      setExperience((prev) => (prev < 10 ? prev + 1 : prev));
    }, 200);

    return () => {
      clearInterval(projInterval);
      clearInterval(clientInterval);
      clearInterval(expInterval);
    };
  }, []);

  return (
    <div className="about">
      <section className="about-hero">
        <h1>About Us</h1>
        <p>
          We build responsive, modern web applications using React.js and
          cutting-edge technologies.
        </p>
      </section>

      <div className="about-grid">
        <div className="about-card">
          <h2>Mission</h2>
          <p>Deliver high-quality solutions that empower businesses and delight users.</p>
        </div>

        <div className="about-card">
          <h2>Vision</h2>
          <p>Create innovative digital experiences that shape the future of the web.</p>
        </div>

        <div className="about-card">
          <h2>Values</h2>
          <p>Integrity, creativity, and collaboration drive everything we do.</p>
        </div>
      </div>

      <section className="about-extra">
        <h2>Our Team</h2>
        <p>
          A passionate group of developers, designers, and strategists working together to bring ideas to life.
        </p>
      </section>

      {/* Animated Counters */}
      <section className="about-stats">
        <div className="stat-box">
          <h2>{projects}+</h2>
          <p>Projects Delivered</p>
        </div>
        <div className="stat-box">
          <h2>{clients}+</h2>
          <p>Clients Worldwide</p>
        </div>
        <div className="stat-box">
          <h2>{experience}+</h2>
          <p>Years of Experience</p>
        </div>
      </section>
    </div>
  );
}

export default About;

