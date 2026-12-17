import { useState } from "react";
import { useDispatch } from "react-redux";
import { addItem, updateItem } from "../store/catalogSlice";
import PrivateRoute from "../pages/auth/privateroute";
export default function CatalogFormModal({
  isOpen,
  mode = "add",
  defaultType = "movie",
  initialItem,
  onClose
}) {
  const dispatch = useDispatch();
  const [title, setTitle] = useState(initialItem ? initialItem.title : "");
  const [type, setType] = useState(initialItem ? initialItem.type : defaultType);
  const [meta, setMeta] = useState(initialItem?.meta || "");
  const [rating, setRating] = useState(initialItem?.rating || "");
  const [releaseInfo, setReleaseInfo] = useState(initialItem?.releaseInfo || "");
  const [imageUrl, setImageUrl] = useState(initialItem?.imageUrl || "");
  const [description, setDescription] = useState(initialItem?.description || "");
  const [error, setError] = useState("");
  if (!isOpen) return null;
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!title.trim() === "") {
      setError("Title is required");
      return;
    }
    const newItem = {
      title,
      type,
      meta,
      rating,
      releaseInfo,
      imageUrl,
      description
    };
    if (mode === "edit") {
      dispatch(updateItem({ id: initialItem.id, ...newItem }));
    } else {
      dispatch(addItem(newItem));
    }
    onClose();
  };
  return (
    <PrivateRoute>
      <div className="modal-backdrop" onClick={onClose}>
        <div className="modal-panel" onClick={(e) => e.stopPropagation()}>

          <h3>{mode === "edit" ? "Edit Item" : "Add New Item"}</h3>

          {error && <p className="error">{error}</p>}

          <form onSubmit={handleSubmit} className="auth-form">

            <label>Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter title"
            />

            <label>Type</label>
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="movie">Movie</option>
              <option value="show">Show</option>
            </select>

            <label>Info / Genre</label>
            <input
              value={meta}
              onChange={(e) => setMeta(e.target.value)}
              placeholder="Action, Thriller..."
            />

            <label>Rating</label>
            <input
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              placeholder="8.5 / 10"
            />

            <label>Release Info</label>
            <input
              value={releaseInfo}
              onChange={(e) => setReleaseInfo(e.target.value)}
              placeholder="2025"
            />

            <label>Poster Image URL</label>
            <input
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="Image URL"
            />

            <label>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description..."
            />

            <div className="profile-actions">
              <button type="submit">
                {mode === "edit" ? "Save Changes" : "Add Item"}
              </button>

              <button type="button" onClick={onClose}>
                Cancel
              </button>
            </div>

          </form>
        </div>
      </div>
    </PrivateRoute>
  );

}
