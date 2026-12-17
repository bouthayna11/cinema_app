import { useState } from "react";
import { useSelector } from "react-redux";
import Navbar from "../components/Navbar";
import HeroBanner from "../components/HeroBanner";
import ShowRow from "../components/ShowRow";
import CatalogFormModal from "../components/CatalogFormModal";
import { HERO_SHOW } from "../data/data";
import PrivateRoute from "./auth/privateroute";
export default function Home() {
  const items = useSelector((state) => state.catalog.items);

  const [modalState, setModalState] = useState({
    isOpen: false,
    defaultType: "movie",
  });

  const heroShow =
    items.find((item) => item.category === "hero") || items[0] || HERO_SHOW;
  const nextWatchShows = items.filter(
    (item) =>
      item.category === "next_watch" ||
      (item.type === "show" &&
        item.category !== "hero" &&
        item.category !== "coming")
  );
  const moviesShows = items.filter(
    (item) =>
      item.category === "movie" ||
      (item.type === "movie" && item.category !== "coming")
  );
  const comingShows = items.filter((item) => item.category === "coming");

  const openAdd = (defaultType) =>
    setModalState({
      isOpen: true,
      defaultType,
    });

  return (
    <div className="home-page">
      <Navbar />
      <HeroBanner show={heroShow} />

      <div className="home-manage-bar">
        <button
          type="button"
          className="manage-add-btn"
          onClick={() => openAdd("movie")}
        >
          Add New Movie
        </button>
        <button
          type="button"
          className="manage-add-secondary-btn"
          onClick={() => openAdd("show")}
        >
          Add New Show
        </button>
      </div>

      <ShowRow
        title="Your Next Watch"
        shows={nextWatchShows}
        variant="play"
      />
      <ShowRow title="Movies" shows={moviesShows} variant="play" />
      <ShowRow
        title="Coming Soon"
        shows={comingShows}
        variant="reminder"
      />

      <CatalogFormModal
        isOpen={modalState.isOpen}
        mode="add"
        defaultType={modalState.defaultType}
        onClose={() =>
          setModalState({
            isOpen: false,
            defaultType: "movie",
          })
        }
      />
    </div>
  );
}
