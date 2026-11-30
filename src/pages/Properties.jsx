import { useMemo, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  Heart,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import { properties } from "../data/properties";
import { isFavorite, toggleFavorite } from "../utils/favorites";
export default function Properties() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [maxPrice, setMaxPrice] = useState("");
  const [minBeds, setMinBeds] = useState("");
  const [sort, setSort] = useState("featured");
  const [favoriteVersion, setFavoriteVersion] = useState(0);

  const filteredProperties = useMemo(() => {
    let result = [...properties];

    if (search.trim()) {
      result = result.filter((property) =>
        `${property.title} ${property.location}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      );
    }

    if (type !== "All") {
      result = result.filter((property) => property.type === type);
    }

    if (maxPrice) {
      result = result.filter((property) => property.price <= Number(maxPrice));
    }

    if (minBeds) {
      result = result.filter((property) => property.beds >= Number(minBeds));
    }

    if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sort === "beds") {
      result.sort((a, b) => b.beds - a.beds);
    }

    return result;
  }, [search, type, maxPrice, minBeds, sort]);

  const clearFilters = () => {
    setSearch("");
    setType("All");
    setMaxPrice("");
    setMinBeds("");
    setSort("featured");
  };
  const handleFavorite = (id) => {
    toggleFavorite(id);
    setFavoriteVersion((value) => value + 1);
  };
  return (
    <div className="es-page">
      <Navbar />

      <section className="es-properties-page">
        <div className="es-properties-heading">
          <div>
            <span className="es-eyebrow">OUR COLLECTION</span>
            <h1>
              Find your <em>perfect</em> place.
            </h1>
            <p>
              Explore a curated collection of exceptional properties designed
              for the way you want to live.
            </p>
          </div>
        </div>

        <div className="es-properties-toolbar">
          <div className="es-list-search">
            <Search size={18} />
            <input
              placeholder="Search by city or property..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="es-filter-control">
            <SlidersHorizontal size={17} />
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="All">All property types</option>
              <option value="Villa">Villa</option>
              <option value="Apartment">Apartment</option>
              <option value="House">House</option>
            </select>
          </div>

          <div className="es-filter-control">
            <BedDouble size={17} />
            <select
              value={minBeds}
              onChange={(e) => setMinBeds(e.target.value)}
            >
              <option value="">Any bedrooms</option>
              <option value="2">2+ bedrooms</option>
              <option value="3">3+ bedrooms</option>
              <option value="4">4+ bedrooms</option>
              <option value="5">5+ bedrooms</option>
            </select>
          </div>

          <div className="es-filter-control">
            <ArrowUpDown size={17} />
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="beds">Most Bedrooms</option>
            </select>
          </div>
        </div>

        <div className="es-properties-results">
          <div className="es-results-top">
            <span>
              <strong>{filteredProperties.length}</strong> properties found
            </span>

            <button className="es-clear-filters" onClick={clearFilters}>
              <X size={15} />
              Clear filters
            </button>
          </div>

          {filteredProperties.length > 0 ? (
            <div className="es-properties-grid">
              {filteredProperties.map((property) => (
                <article className="es-property-card" key={property.id}>
                  <div className="es-property-image">
                    <img src={property.image} alt={property.title} />

                    {property.featured && (
                      <span className="es-featured-badge">FEATURED</span>
                    )}

                    <button
                      className={`es-favorite-btn ${
                        isFavorite(property.id) ? "is-saved" : ""
                      }`}
                      onClick={() => handleFavorite(property.id)}
                      aria-label="Toggle favorite"
                    >
                      <Heart
                        size={18}
                        fill={isFavorite(property.id) ? "currentColor" : "none"}
                      />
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
                        {property.area} sqft
                      </span>
                    </div>

                    <Link
                      to={`/property/${property.id}`}
                      className="es-property-link"
                    >
                      View property <span>↗</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="es-empty-state">
              <Search size={36} />
              <h3>No properties found</h3>
              <p>Try adjusting your search or filters.</p>
              <button onClick={clearFilters}>Reset filters</button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
