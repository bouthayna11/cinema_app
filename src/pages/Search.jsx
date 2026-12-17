
import { useState } from "react";
import { useSelector } from "react-redux";
import Navbar from "../components/Navbar";
import ShowRow from "../components/ShowRow";

export default function Search() {
  const items = useSelector((state) => state.catalog.items);

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const categories = [
    { value: "all", label: "All" },
    { value: "show", label: "Shows" },
    { value: "movie", label: "Movies" },
    { value: "coming", label: "Coming Soon" },
  ];

  const results = items.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(query.toLowerCase());

    const matchesCategory =
      category === "all" ||
      item.type === category ||
      (category === "coming" && item.category === "coming");

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="inner-page search-page">
      <Navbar />

      <div className="search-container">

        <h1 className="search-heading">Explore Titles</h1>

        <p className="search-subtitle">
          Find your favorite movies and shows.
        </p>

        <div className="search-bar-wrap">

          <div className="search-input-box">
            <span className="search-icon">⌕</span>

            <input
              type="search"
              className="search-input"
              placeholder="Search movies and shows..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />

            {query && (
              <button
                className="clear-search"
                onClick={() => setQuery("")}
              >
                ✕
              </button>
            )}
          </div>

          <div className="search-filter-pills">
            {categories.map((item) => (
              <button
                key={item.value}
                className={
                  category === item.value ? "active" : ""
                }
                onClick={() => setCategory(item.value)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="search-results">

          <div className="search-results-heading">
            <h2>
              {query ? "Search Results" : "Discover"}
            </h2>

            <span>
              {results.length} results
            </span>
          </div>

          {results.length > 0 ? (
            <ShowRow
              title=""
              shows={results}
            />
          ) : (
            <div className="empty-state">
              <span>⌕</span>
              <h2>No results found</h2>
              <p>
                Try searching with another title or category.
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
