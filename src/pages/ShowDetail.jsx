
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import Navbar from "../components/Navbar";
import CatalogFormModal from "../components/CatalogFormModal";

import {
  deleteItem,
  toggleMyList,
  toggleReminder,
} from "../store/catalogSlice";

export default function ShowDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const items = useSelector((state) => state.catalog.items);
  const myList = useSelector((state) => state.catalog.myList);
  const reminders = useSelector((state) => state.catalog.reminders);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [failedPosterId, setFailedPosterId] = useState(null);

  const show = items.find((item) => String(item.id) === String(id));

  if (!show) {
    return <p className="error">Show not found.</p>;
  }

  const isMovie = show.type === "movie";
  const isComingSoon = show.category === "coming";

  const isLiked = myList.includes(show.id);
  const isReminded = reminders.includes(show.id);

  const videoUrl =
    show.videoUrl ||
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

  const handleDelete = () => {
    dispatch(deleteItem(show.id));
    navigate("/");
  };

  return (
    <div className="detail-page">
      <Navbar />

      <div className="detail-container">

        <button
          className="back-home-btn"
          onClick={() => navigate("/")}
        >
          ← Back to Home
        </button>

        <div className="detail-content">

          <div className="detail-poster-box">
            {(show.posterUrl || show.imageUrl) && failedPosterId !== show.id ? (
              <img
                src={show.posterUrl || show.imageUrl}
                alt={show.title}
                className="detail-poster"
                referrerPolicy="no-referrer"
                onError={() => setFailedPosterId(show.id)}
              />
            ) : (
              <div className="show-card-placeholder detail-poster-placeholder">
                <span className="show-card-badge">
                  {show.badge || (isMovie ? "MOVIE" : "SERIES")}
                </span>
                <div className="placeholder-play">▶</div>
                <p className="placeholder-title">{show.title}</p>
              </div>
            )}
          </div>

          <div className="detail-info">

            <span className="detail-rating">
              ⭐ Rating: {show.rating || "8.7 / 10"}
            </span>

            <h1>{show.title}</h1>

            <p className="detail-meta">{show.meta}</p>

            <p className="detail-release">
              {show.releaseInfo}
            </p>

            <p className="detail-description">
              {show.description}
            </p>

            <div className="detail-actions">

              <button
                className="detail-btn play-detail-btn"
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying
                  ? "Close Player"
                  : isComingSoon
                    ? "Play Trailer"
                    : "▶ Play"}
              </button>

              <button
                className={`detail-btn like-detail-btn ${isLiked ? "active" : ""}`}
                onClick={() => dispatch(toggleMyList(show.id))}
              >
                {isLiked ? "♥ Liked" : "♡ Like"}
              </button>

              <button
                className={`detail-btn reminder-detail-btn ${isReminded ? "active" : ""}`}
                onClick={() => dispatch(toggleReminder(show.id))}
              >
                {isReminded ? "✓ Reminder set" : "Remind Me"}
              </button>

              <button
                className="detail-btn edit-detail-btn"
                onClick={() => setIsEditing(true)}
              >
                ✎ Modify
              </button>

              <button
                className="detail-btn delete-detail-btn"
                onClick={handleDelete}
              >
                Delete
              </button>

            </div>
          </div>
        </div>

        {isPlaying && (
          <video
            src={videoUrl}
            poster={show.posterUrl || show.imageUrl}
            controls
            autoPlay
            className="detail-video-player"
          />
        )}

        <CatalogFormModal
          isOpen={isEditing}
          mode="edit"
          defaultType={isMovie ? "movie" : "show"}
          initialItem={show}
          onClose={() => setIsEditing(false)}
        />

      </div>
    </div>
  );
}
