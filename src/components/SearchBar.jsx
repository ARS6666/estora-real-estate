import { Search, MapPin, ChevronDown } from "lucide-react";

export default function SearchBar({ onSearch }) {
  return (
    <form
      className="es-search-bar"
      onSubmit={(event) => {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        onSearch({
          location: formData.get("location"),
          type: formData.get("type"),
        });
      }}
    >
      <div className="es-search-field">
        <MapPin size={19} />
        <div className="es-search-content">
          <label>Location</label>
          <input
            name="location"
            placeholder="City or neighborhood"
          />
        </div>
      </div>

      <div className="es-search-divider" />

      <div className="es-search-field">
        <div className="es-search-content">
          <label>Property type</label>
          <select name="type" defaultValue="">
            <option value="">All properties</option>
            <option value="Villa">Villa</option>
            <option value="Apartment">Apartment</option>
            <option value="House">House</option>
          </select>
        </div>
        <ChevronDown size={16} />
      </div>

      <button type="submit" className="es-search-submit">
        <Search size={18} />
        <span>Search</span>
      </button>
    </form>
  );
}