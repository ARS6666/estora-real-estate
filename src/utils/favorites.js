
const STORAGE_KEY = "estora_favorites";

export function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export function isFavorite(id) {
  return getFavorites().some((item) => String(item) === String(id));
}

export function toggleFavorite(id) {
  const favorites = getFavorites();
  const exists = favorites.some((item) => String(item) === String(id));

  const updated = exists
    ? favorites.filter((item) => String(item) !== String(id))
    : [...favorites, id];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

  return !exists;
}
