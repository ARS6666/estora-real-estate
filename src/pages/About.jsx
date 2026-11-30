
import { ArrowUpRight, Award, Home, ShieldCheck, Users } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function About() {
  const values = [
    {
      icon: <ShieldCheck />,
      title: "Trust & Transparency",
      text: "Clear communication and honest guidance at every stage of your property journey.",
    },
    {
      icon: <Award />,
      title: "Curated Excellence",
      text: "A carefully selected collection of properties chosen for quality and character.",
    },
    {
      icon: <Users />,
      title: "Client First",
      text: "A thoughtful experience built around your priorities, expectations and goals.",
    },
  ];

  return (
    <div className="es-page">
      <Navbar />

      <main className="es-about-page">
        <section className="es-about-hero">
          <div className="es-about-hero-content">
            <span className="es-eyebrow">THE ESTORA STORY</span>
            <h1>More than a place. <em>A way of living.</em></h1>
            <p>
              We believe finding a home is about discovering a space
              that reflects who you are and the life you want to create.
            </p>
            <Link to="/properties" className="es-about-button">
              Explore our properties <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="es-about-hero-image">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
              alt="Elegant contemporary living room"
            />
          </div>
        </section>

        <section className="es-about-intro">
          <div>
            <span className="es-eyebrow">OUR PHILOSOPHY</span>
            <h2>Real estate, with <em>a personal touch.</em></h2>
          </div>
          <p>
            ESTORA is built around a simple idea: exceptional properties
            deserve an exceptional experience. We bring together thoughtful
            presentation, carefully curated listings and a client-focused
            approach to make discovering your next property feel effortless.
          </p>
        </section>

        <section className="es-about-values">
          <div className="es-about-section-heading">
            <span className="es-eyebrow">WHAT DEFINES US</span>
            <h2>Our values.</h2>
          </div>

          <div className="es-about-value-grid">
            {values.map((item) => (
              <article className="es-about-value-card" key={item.title}>
                <div className="es-about-value-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="es-about-cta">
          <div>
            <span className="es-eyebrow">YOUR NEXT CHAPTER</span>
            <h2>Let's find somewhere <em>you belong.</em></h2>
          </div>
          <Link to="/contact">
            Get in touch <ArrowUpRight size={18} />
          </Link>
        </section>
      </main>
    </div>
  );
}
