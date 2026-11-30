import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  BedDouble,
  Bath,
  Maximize,
  MapPin,
  Heart,
  Check,
  Phone,
  Mail,
  ShieldCheck,
} from "lucide-react";

import Navbar from "../components/Navbar";
import { properties } from "../data/properties";
import { isFavorite, toggleFavorite } from "../utils/favorites";
export default function PropertyDetails() {
  const { id } = useParams();
  const property = properties.find((item) => String(item.id) === String(id));

  const [saved, setSaved] = useState(() => isFavorite(id));
  const [showContact, setShowContact] = useState(false);

  if (!property) {
    return (
      <div className="es-detail-not-found">
        <Navbar />
        <h1>Property not found</h1>
        <Link to="/properties">Back to properties</Link>
      </div>
    );
  }

  const gallery = [
    property.image,
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
  ];

  const features = [
    "Modern architecture",
    "Premium finishes",
    "Natural lighting",
    "Private outdoor space",
    "Premium location",
    "Designed for comfort",
  ];

  return (
    <div className="es-detail-page">
      <Navbar />

      <div className="es-detail-container">
        <Link to="/properties" className="es-detail-back">
          <ArrowLeft size={17} />
          Back to properties
        </Link>

        <div className="es-detail-title-row">
          <div>
            <span className="es-eyebrow">ESTORA EXCLUSIVE</span>
            <h1>{property.title}</h1>
            <div className="es-detail-location">
              <MapPin size={17} />
              {property.location}
            </div>
          </div>

          <button
            className={`es-detail-save ${saved ? "is-saved" : ""}`}
            onClick={() => setSaved(toggleFavorite(property.id))}
          >
            <Heart size={18} fill={saved ? "currentColor" : "none"} />
            {saved ? "Saved" : "Save property"}
          </button>
        </div>

        <div className="es-detail-gallery">
          <div className="es-detail-gallery-main">
            <img src={gallery[0]} alt={property.title} />
          </div>

          <div className="es-detail-gallery-side">
            {gallery.slice(1).map((image, index) => (
              <div className="es-detail-gallery-small" key={index}>
                <img src={image} alt={`${property.title} view ${index + 2}`} />
              </div>
            ))}
          </div>
        </div>

        <div className="es-detail-content">
          <div className="es-detail-main">
            <div className="es-detail-overview">
              <div className="es-detail-type">
                {property.type} <span>•</span> For Sale
              </div>

              <h2>Property overview</h2>

              <p>
                Discover a thoughtfully designed property combining refined
                architecture, exceptional comfort and a desirable location.
                Every detail has been considered to create a home that feels
                both timeless and modern.
              </p>

              <p>
                With generous living spaces, carefully selected finishes and an
                inviting atmosphere, this property offers an exceptional
                opportunity for homeowners and investors.
              </p>
            </div>

            <div className="es-detail-specs">
              <div>
                <BedDouble size={22} />
                <strong>{property.beds}</strong>
                <span>Bedrooms</span>
              </div>

              <div>
                <Bath size={22} />
                <strong>{property.baths}</strong>
                <span>Bathrooms</span>
              </div>

              <div>
                <Maximize size={22} />
                <strong>{property.area}</strong>
                <span>Sq. Ft.</span>
              </div>
            </div>

            <section className="es-detail-features">
              <h2>Property features</h2>

              <div className="es-detail-feature-grid">
                {features.map((feature) => (
                  <div key={feature} className="es-detail-feature">
                    <Check size={17} />
                    {feature}
                  </div>
                ))}
              </div>
            </section>

            <section className="es-detail-location-section">
              <h2>Location</h2>

              <div className="es-detail-location-box">
                <MapPin size={22} />
                <div>
                  <strong>{property.location}</strong>
                  <p>
                    Located in a sought-after neighborhood with convenient
                    access to local amenities.
                  </p>
                </div>
              </div>
            </section>
          </div>

          <aside className="es-detail-sidebar">
            <div className="es-detail-price-card">
              <span className="es-detail-price-label">Asking price</span>

              <h2>${property.price.toLocaleString()}</h2>

              <span className="es-detail-price-sub">
                Exclusive property listing
              </span>

              <div className="es-detail-card-divider" />

              <div className="es-detail-summary">
                <span>Property type</span>
                <strong>{property.type}</strong>
              </div>

              <div className="es-detail-summary">
                <span>Bedrooms</span>
                <strong>{property.beds}</strong>
              </div>

              <div className="es-detail-summary">
                <span>Bathrooms</span>
                <strong>{property.baths}</strong>
              </div>

              <div className="es-detail-summary">
                <span>Area</span>
                <strong>{property.area} sqft</strong>
              </div>

              <button
                className="es-detail-contact-btn"
                onClick={() => setShowContact(!showContact)}
              >
                Contact agent
                <ArrowUpRight size={18} />
              </button>

              {showContact && (
                <div className="es-detail-contact-info">
                  <a href="mailto:hello@estora.com">
                    <Mail size={17} />
                    hello@estora.com
                  </a>

                  <a href="tel:+12025550148">
                    <Phone size={17} />
                    +1 (202) 555-0148
                  </a>
                </div>
              )}

              <div className="es-detail-trust">
                <ShieldCheck size={18} />
                <span>Exclusive ESTORA listing</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
