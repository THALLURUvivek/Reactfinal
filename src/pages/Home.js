import Hero from "../components/Hero";

function Home() {
  return (
    <>
      <Hero />

      <section className="home-section">
        <h1 className="section-title">Why Choose Us?</h1>

        <div className="features">
          <div className="feature-box">
            <div className="icon">📱</div>
            <h2>Responsive</h2>
            <p>Works perfectly on all devices, ensuring seamless user experience.</p>
          </div>

          <div className="feature-box">
            <div className="icon">⚡</div>
            <h2>Fast</h2>
            <p>Optimized performance with modern technologies for speed and reliability.</p>
          </div>

          <div className="feature-box">
            <div className="icon">🎨</div>
            <h2>Creative</h2>
            <p>Beautiful UI/UX design crafted to engage and inspire users.</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Get Started?</h2>
        <p>Join us today and experience the difference.</p>
        <button className="cta-btn">Contact Us</button>
      </section>
    </>
  );
}

export default Home;
