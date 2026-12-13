import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addItem, updateItem } from "../store/catalogSlice";

export default function CatalogFormModal({
  isOpen,
  mode = "add",
  defaultType = "movie",
  initialItem = null,
  onClose,
}) {
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [type, setType] = useState(defaultType);
  const [meta, setMeta] = useState("");
  const [rating, setRating] = useState("");
  const [releaseInfo, setReleaseInfo] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    if (mode === "edit" && initialItem) {
      setTitle(initialItem.title || "");
      setType(initialItem.type || defaultType);
      setMeta(initialItem.meta || "");
      setRating(initialItem.rating || "");
      setReleaseInfo(initialItem.releaseInfo || "");
      setImageUrl(initialItem.imageUrl || "");
      setDescription(initialItem.description || "");
    } else {
      setTitle("");
      setType(defaultType);
      setMeta("");
      setRating("8.5 / 10");
      setReleaseInfo("");
      setImageUrl("");
      setDescription("");
    }
    setError("");
  }, [isOpen, mode, defaultType, initialItem]);

  if (!isOpen) return null;

  const isMovie = type === "movie";
  const heading =
    mode === "edit"
      ? isMovie
        ? "Modify Movie"
        : "Modify Show"
      : isMovie
        ? "Add New Movie"
        : "Add New Show";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Title is required.");
      return;
    }

    const payload = {
      title: title.trim(),
      type,
      meta: meta.trim(),
      rating: rating.trim(),
      releaseInfo: releaseInfo.trim(),
      imageUrl: imageUrl.trim(),
      description: description.trim(),
    };

    if (mode === "edit" && initialItem) {
      dispatch(updateItem({ id: initialItem.id, ...payload }));
    } else {
      dispatch(addItem(payload));
    }
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{heading}</h3>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {error && <p className="error">{error}</p>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div>
            <label htmlFor="cat-title">Title</label>
            <input
              id="cat-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={isMovie ? "e.g. Inception" : "e.g. Stranger Things"}
              required
            />
          </div>

          <div>
            <label htmlFor="cat-meta">Info / Genre</label>
            <input
              id="cat-meta"
              value={meta}
              onChange={(e) => setMeta(e.target.value)}
              placeholder={
                isMovie
                  ? "Movie • Action • 2025 • 2h 05m"
                  : "Show • Thriller • 2025 • 2 seasons"
              }
            />
          </div>

          <div>
            <label htmlFor="cat-rating">Rating</label>
            <input
              id="cat-rating"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              placeholder="8.5 / 10"
            />
          </div>

          <div>
            <label htmlFor="cat-release">Release Info (optional)</label>
            <input
              id="cat-release"
              value={releaseInfo}
              onChange={(e) => setReleaseInfo(e.target.value)}
              placeholder="e.g. Coming June 27"
            />
          </div>

          <div>
            <label htmlFor="cat-image">Poster Image URL (optional)</label>
            <input
              id="cat-image"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="Leave blank to auto-generate poster"
            />
          </div>

          <div>
            <label htmlFor="cat-desc">Description</label>
            <textarea
              id="cat-desc"
              rows="3"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short synopsis..."
            />
          </div>

          <div className="profile-actions">
            <button type="submit">
              {mode === "edit" ? "Save Changes" : heading}
            </button>
            <button
              type="button"
              className="profile-secondary-btn"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

