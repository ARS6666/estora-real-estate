import { useState } from "react";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import PropertyCard from "../components/PropertyCard";
import { properties } from "../data/properties";
import { ArrowUpRight, ArrowRight } from "lucide-react";

export default function Home() {
  const [search, setSearch] = useState({
    location: "",
    type: "",
  });

  const filteredProperties = properties.filter((property) => {
    const matchesLocation = property.location
      .toLowerCase()
      .includes(search.location.trim().toLowerCase());

    const matchesType =
      !search.type || property.type === search.type;

    return matchesLocation && matchesType;
  });

  return (
    <div className="es-home" id="home">
      <Navbar />

      <main>
        <section className="es-hero">
          <div className="es-hero-content">
            <div className="es-hero-label">
              <span className="es-hero-dot" />
              DISCOVER YOUR NEXT HOME
            </div>

            <h1>
              Find a place
              <br />
              to <em>call home.</em>
            </h1>

            <p>
              Discover exceptional properties, thoughtfully selected
              for the way you want to live.
            </p>

            <SearchBar onSearch={setSearch} />

            <div className="es-hero-bottom">
              <span>Explore exceptional places to live.</span>
              <a href="#properties">
                Explore properties
                <ArrowRight size={16} />
              </a>
            </div>
          </div>

          <div className="es-hero-image">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90"
              alt="Modern luxury home interior"
            />

            <div className="es-hero-image-overlay" />

            <div className="es-hero-image-caption">
              <span>01 — CURATED LIVING</span>
              <span>Architecture meets lifestyle.</span>
            </div>
          </div>
        </section>

        <section className="es-featured" id="properties">
          <div className="es-section-heading">
            <div>
              <span className="es-section-eyebrow">
                OUR SELECTION
              </span>

              <h2>
                Exceptional <em>properties.</em>
              </h2>

              <p>
                Explore spaces that inspire a new way of living.
              </p>
            </div>

            <a href="#properties" className="es-view-all">
              View all properties
              <ArrowUpRight size={18} />
            </a>
          </div>

          {filteredProperties.length > 0 ? (
            <div className="es-property-grid">
              {filteredProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                />
              ))}
            </div>
          ) : (
            <div className="es-empty">
              <h3>No properties found</h3>
              <p>Try another location or property type.</p>
              <button
                onClick={() =>
                  setSearch({ location: "", type: "" })
                }
              >
                Reset search
              </button>
            </div>
          )}
        </section>

        <section className="es-about-preview" id="about">
          <div className="es-about-preview-image">
            <img
              src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85"
              alt="Minimalist residential architecture"
              loading="lazy"
            />
          </div>

          <div className="es-about-preview-content">
            <span className="es-section-eyebrow">
              THE ESTORA APPROACH
            </span>

            <h2>
              More than a property.
              <br />
              <em>A place to belong.</em>
            </h2>

            <p>
              We believe finding a home should be an inspiring
              experience. Discover thoughtfully selected properties
              where design, comfort and location come together.
            </p>

            <a href="#contact" className="es-about-link">
              Discover our approach
              <ArrowRight size={18} />
            </a>
          </div>
        </section>

        <section className="es-contact-banner" id="contact">
          <div>
            <span className="es-section-eyebrow">
              YOUR NEXT CHAPTER
            </span>

            <h2>
              Ready to find
              <br />
              <em>your place?</em>
            </h2>
          </div>

          <a href="mailto:hello@estora.example">
            Let's talk
            <ArrowUpRight size={20} />
          </a>
        </section>
      </main>

      <footer className="es-footer">
        <a href="#home" className="es-logo">
          ESTORA<span>.</span>
        </a>

        <p>Discover spaces. Find your place.</p>

        <span>© 2026 ESTORA. All rights reserved.</span>
      </footer>
    </div>
  );
}