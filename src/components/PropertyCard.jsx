
import { useState } from "react";
import { MapPin, BedDouble, Bath, Maximize, Heart } from "lucide-react";
import { isFavorite, toggleFavorite } from "../utils/favorites";

export default function PropertyCard({ property }) {
  const [saved, setSaved] = useState(() => isFavorite(property.id));

  const handleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setSaved(toggleFavorite(property.id));
  };

  return (
    <article className="es-property-card">
      <div className="es-property-image-wrap">
        <img
          src={property.image}
          alt={property.title}
          className="es-property-image"
          loading="lazy"
        />

        <span className="es-property-badge">Featured</span>

        <button
          className={`es-property-favorite ${saved ? "is-saved" : ""}`}
          aria-label={saved ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={saved}
          onClick={handleFavorite}
        >
          <Heart size={18} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="es-property-content">
        <div className="es-property-price">
          ${property.price.toLocaleString("en-US")}
        </div>

        <h3>{property.title}</h3>

        <p className="es-property-location">
          <MapPin size={15} />
          {property.location}
        </p>

        <div className="es-property-meta">
          <span>
            <BedDouble size={16} />
            {property.beds} Beds
          </span>

          <span>
            <Bath size={16} />
            {property.baths} Baths
          </span>

          <span>
            <Maximize size={16} />
            {property.area} m²
          </span>
        </div>
      </div>
    </article>
  );
}
