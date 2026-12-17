import { useState } from "react";
import { useSelector } from "react-redux";
import Navbar from "../components/Navbar";
import ShowRow from "../components/ShowRow";

export default function Search() {
  const items = useSelector((state) => state.catalog.items);

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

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
    <div className="inner-page">
      <Navbar />

      <div className="search-bar-wrap">
        <input
          type="search"
          className="search-input"
          placeholder="Search movies and shows..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <div className="search-filter-pills">
          <button onClick={() => setCategory("all")}>All</button>
          <button onClick={() => setCategory("show")}>Shows</button>
          <button onClick={() => setCategory("movie")}>Movies</button>
          <button onClick={() => setCategory("coming")}>Coming Soon</button>
        </div>
      </div>

      {results.length > 0 ? (
        <ShowRow title="Search Results" shows={results} />
      ) : (
        <p className="empty-state">No results found.</p>
      )}
    </div>
  );
}