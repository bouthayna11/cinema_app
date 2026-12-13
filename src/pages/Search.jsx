import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import Navbar from "../components/Navbar";
import ShowRow from "../components/ShowRow";

const CATEGORY_OPTIONS = [
  { id: "all", label: "All" },
  { id: "show", label: "Shows" },
  { id: "movie", label: "Movies" },
  { id: "coming", label: "Coming Soon" },
];

function extractGenres(meta = "") {
  const parts = meta.split("•").map((part) => part.trim());
  if (parts.length < 2) return [];
  const genrePart = parts[1];
  if (!genrePart || /^\d{4}$/.test(genrePart)) return [];
  return genrePart
    .split("&")
    .map((g) => g.trim())
    .filter(Boolean);
}

export default function Search() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedGenre, setSelectedGenre] = useState("all");
  const items = useSelector((state) => state.catalog.items);

  const genres = useMemo(() => {
    const unique = new Set();
    items.forEach((item) => {
      extractGenres(item.meta).forEach((g) => unique.add(g));
    });
    return Array.from(unique).sort();
  }, [items]);

  const normalized = query.trim().toLowerCase();

  const results = items.filter((item) => {
    const matchesCategory =
      selectedCategory === "all" ||
      (selectedCategory === "coming"
        ? item.category === "coming" ||
          String(item.id || "").toLowerCase().startsWith("coming-")
        : item.type === selectedCategory);

    if (!matchesCategory) return false;

    if (selectedGenre !== "all") {
      const itemGenres = extractGenres(item.meta).map((g) => g.toLowerCase());
      const metaMatches = (item.meta || "")
        .toLowerCase()
        .includes(selectedGenre.toLowerCase());
      if (
        !itemGenres.includes(selectedGenre.toLowerCase()) &&
        !metaMatches
      ) {
        return false;
      }
    }

    if (!normalized) return true;

    return (
      item.title.toLowerCase().includes(normalized) ||
      (item.meta && item.meta.toLowerCase().includes(normalized)) ||
      (item.description && item.description.toLowerCase().includes(normalized))
    );
  });

  const activeCategoryLabel =
    CATEGORY_OPTIONS.find((c) => c.id === selectedCategory)?.label || "All";

  const rowTitle = normalized
    ? `Results for "${query}" (${results.length})`
    : selectedCategory !== "all" || selectedGenre !== "all"
      ? `${activeCategoryLabel}${selectedGenre !== "all" ? ` • ${selectedGenre}` : ""} (${results.length})`
      : "Browse All";

  return (
    <div className="inner-page">
      <Navbar />
      <div className="search-bar-wrap">
        <div className="search-controls">
          <input
            type="search"
            className="search-input"
            placeholder="Search shows, movies, genres..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <select
            className="search-genre-select"
            aria-label="Filter by genre"
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
          >
            <option value="all">All Genres</option>
            {genres.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </div>

        <div className="search-filter-pills" role="group" aria-label="Category filter">
          {CATEGORY_OPTIONS.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`filter-pill${selectedCategory === cat.id ? " active" : ""}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {results.length > 0 ? (
        <ShowRow title={rowTitle} shows={results} variant="play" />
      ) : (
        <div className="empty-state">
          <p>No titles matched your search or selected category.</p>
          {(query || selectedCategory !== "all" || selectedGenre !== "all") && (
            <button
              type="button"
              className="manage-add-secondary-btn"
              onClick={() => {
                setQuery("");
                setSelectedCategory("all");
                setSelectedGenre("all");
              }}
            >
              Reset Filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}
