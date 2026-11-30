
import { useEffect, useState } from "react";
import { Heart, MapPin, BedDouble, Bath, Maximize, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import { properties } from "../data/properties";
import { getFavorites, toggleFavorite } from "../utils/favorites";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const savedIds = getFavorites();
    setFavorites(
      properties.filter((property) =>
        savedIds.some((id) => String(id) === String(property.id))
      )
    );
  }, []);

  const removeFavorite = (id) => {
    toggleFavorite(id);
    setFavorites((current) =>
      current.filter((property) => String(property.id) !== String(id))
    );
  };

  return (
    <div className="es-page">
      <Navbar />

      <main className="es-favorites-page">
        <div className="es-favorites-heading">
          <span className="es-eyebrow">YOUR COLLECTION</span>
          <h1>Saved <em>properties.</em></h1>
          <p>All the properties you've saved, together in one place.</p>
        </div>

        <div className="es-favorites-count">
          <Heart size={17} />
          {favorites.length} saved {favorites.length === 1 ? "property" : "properties"}
        </div>

        {favorites.length > 0 ? (
          <div className="es-properties-grid">
            {favorites.map((property) => (
              <article className="es-property-card" key={property.id}>
                <div className="es-property-image">
                  <img src={property.image} alt={property.title} />

                  <button
                    className="es-favorite-btn is-saved"
                    onClick={() => removeFavorite(property.id)}
                    aria-label="Remove from favorites"
                  >
                    <Heart size={18} fill="currentColor" />
                  </button>
                </div>

                <div className="es-property-info">
                  <span className="es-property-price">
                    ${property.price.toLocaleString()}
                  </span>

                  <h3>{property.title}</h3>

                  <div className="es-property-location">
                    <MapPin size={15} />
                    {property.location}
                  </div>

                  <div className="es-property-specs">
                    <span><BedDouble size={16} /> {property.beds} Beds</span>
                    <span><Bath size={16} /> {property.baths} Baths</span>
                    <span><Maximize size={16} /> {property.area} sqft</span>
                  </div>

                  <div className="es-favorite-actions">
                    <Link to={`/property/${property.id}`} className="es-property-link">
                      View property <span>↗</span>
                    </Link>

                    <button
                      onClick={() => removeFavorite(property.id)}
                      aria-label="Remove saved property"
                      title="Remove from favorites"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="es-favorites-empty">
            <div className="es-favorites-empty-icon">
              <Heart size={30} />
            </div>
            <h2>No saved properties yet</h2>
            <p>When you find a property you love, save it here for later.</p>
            <Link to="/properties">Explore properties <span>↗</span></Link>
          </div>
        )}
      </main>
    </div>
  );
}
