import { useState } from "react";
import { useSelector } from "react-redux";
import Navbar from "../components/Navbar";
import ShowRow from "../components/ShowRow";
import CatalogFormModal from "../components/CatalogFormModal";

export default function Catalog({ type, title }) {
  const items = useSelector((state) => state.catalog.items).filter(
    (item) => item.type === type
  );

  const [isAddOpen, setIsAddOpen] = useState(false);

  const isMovie = type === "movie";

  return (
    <div className="inner-page">
      <Navbar />

      <div className="catalog-toolbar">
        <h1 className="catalog-heading">{title}</h1>
        <button
          type="button"
          className="manage-add-btn"
          onClick={() => setIsAddOpen(true)}
        >
          {isMovie ? "Add New Movie" : "Add New Show"}
        </button>
      </div>

      {items.length > 0 ? (
        <ShowRow title={`All ${title}`} shows={items} variant="play" />
      ) : (
        <p className="empty-state">
          No {isMovie ? "movies" : "shows"} yet. Click &ldquo;
          {isMovie ? "Add New Movie" : "Add New Show"}&rdquo; to create one.
        </p>
      )}

      <CatalogFormModal
        isOpen={isAddOpen}
        mode="add"
        defaultType={type}
        onClose={() => setIsAddOpen(false)}
      />
    </div>
  );
}
