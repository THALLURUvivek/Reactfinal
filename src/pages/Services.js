import ServiceCard from "../components/ServiceCard";

function Services() {
  const services = [
    {
      icon: "💻",
      title: "Web Development",
      description: "Responsive websites built with React.js and modern frameworks."
    },
    {
      icon: "🎨",
      title: "UI/UX Design",
      description: "Beautiful, user-friendly interfaces with engaging experiences."
    },
    {
      icon: "🔗",
      title: "API Integration",
      description: "Dynamic applications connected seamlessly with external data."
    },
    {
      icon: "☁️",
      title: "Cloud Solutions",
      description: "Scalable and secure cloud-based applications."
    },
    {
      icon: "📱",
      title: "Mobile Apps",
      description: "Cross-platform mobile apps with smooth performance."
    }
  ];

  return (
    <div className="services">
      <section className="services-hero">
        <h1>Our Services</h1>
        <p>We provide cutting-edge solutions to help your business grow digitally.</p>
      </section>

      <div className="service-container">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="icon">{service.icon}</div>
            <h2>{service.title}</h2>
            <p>{service.description}</p>

            {/* Hover Overlay */}
            <div className="overlay">
              <button className="learn-btn">Learn More</button>
            </div>
          </div>
        ))}
      </div>

      <section className="services-cta">
        <h2>Ready to Transform Your Business?</h2>
        <p>Let’s build something amazing together.</p>
        <button className="cta-btn">Get in Touch</button>
      </section>
    </div>
  );
}

export default Services;
