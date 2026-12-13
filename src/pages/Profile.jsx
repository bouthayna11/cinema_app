import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "../components/Navbar";
import CatalogFormModal from "../components/CatalogFormModal";
import { logout, updateProfile } from "../store/authSlice";
import { deleteItem } from "../store/catalogSlice";

export default function Profile() {
  const currentUser = useSelector((state) => state.auth.currentUser);
  const users = useSelector((state) => state.auth.users);
  const items = useSelector((state) => state.catalog.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [prenom, setPrenom] = useState("");
  const [nom, setNom] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [savedMessage, setSavedMessage] = useState("");

  const [modalState, setModalState] = useState({
    isOpen: false,
    mode: "add",
    defaultType: "movie",
    initialItem: null,
  });

  useEffect(() => {
    if (currentUser) {
      setPrenom(currentUser.prenom || "");
      setNom(currentUser.nom || "");
      setUsername(currentUser.username || "");
      setEmail(currentUser.email || "");
    }
  }, [currentUser]);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const handleSave = (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedUsername = username.trim();
    if (!prenom.trim() || !nom.trim() || !trimmedUsername || !trimmedEmail) {
      setError("All fields are required.");
      return;
    }

    const emailTaken = users.some(
      (u) =>
        u.id !== currentUser.id &&
        u.email.toLowerCase() === trimmedEmail.toLowerCase() &&
        u.email.toLowerCase() !== currentUser.email.toLowerCase()
    );
    if (emailTaken) {
      setError("Another account already uses this email.");
      return;
    }

    setError("");
    dispatch(
      updateProfile({
        prenom: prenom.trim(),
        nom: nom.trim(),
        username: trimmedUsername,
        email: trimmedEmail,
      })
    );
    setIsEditing(false);
    setSavedMessage("Profile updated.");
  };

  const displayName =
    currentUser?.username || currentUser?.prenom || "Profile";
  const initialLetter = displayName.charAt(0).toUpperCase();

  const showsList = items.filter((item) => item.type !== "movie");
  const moviesList = items.filter((item) => item.type === "movie");

  const openAdd = (defaultType) =>
    setModalState({
      isOpen: true,
      mode: "add",
      defaultType,
      initialItem: null,
    });

  const openEdit = (item) =>
    setModalState({
      isOpen: true,
      mode: "edit",
      defaultType: item.type || "show",
      initialItem: item,
    });

  return (
    <div className="inner-page">
      <Navbar />
      <div className="profile-container">
        {currentUser ? (
          <>
            <div className="profile-header">
              <span className="profile-avatar-lg">{initialLetter}</span>
              <div>
                <h2 className="profile-heading">{displayName}</h2>
                <p className="profile-sub">{currentUser.email}</p>
              </div>
            </div>

            {error && <p className="error">{error}</p>}
            {savedMessage && <p className="profile-success">{savedMessage}</p>}

            {isEditing ? (
              <form onSubmit={handleSave} className="auth-form">
                <div>
                  <label htmlFor="profile-prenom">First Name</label>
                  <input
                    id="profile-prenom"
                    value={prenom}
                    onChange={(e) => setPrenom(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="profile-nom">Last Name</label>
                  <input
                    id="profile-nom"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="profile-username">Username</label>
                  <input
                    id="profile-username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="profile-email">Email</label>
                  <input
                    id="profile-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="profile-actions">
                  <button type="submit">Save Changes</button>
                  <button
                    type="button"
                    className="profile-secondary-btn"
                    onClick={() => {
                      setIsEditing(false);
                      setError("");
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="profile-details">
                <p>
                  <strong>Username:</strong> {currentUser.username || "—"}
                </p>
                <p>
                  <strong>Name:</strong>{" "}
                  {[currentUser.prenom, currentUser.nom]
                    .filter(Boolean)
                    .join(" ") || "—"}
                </p>
                <p>
                  <strong>Email:</strong> {currentUser.email}
                </p>

                <div className="profile-actions">
                  <button
                    type="button"
                    className="profile-primary-btn"
                    onClick={() => {
                      setSavedMessage("");
                      setIsEditing(true);
                    }}
                  >
                    Edit Profile
                  </button>
                  <button
                    type="button"
                    className="profile-secondary-btn"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="profile-details">
            <h2>Profile</h2>
            <p>You are not logged in.</p>
            <p className="profile-auth-prompt">
              <Link to="/login">Log In</Link> or{" "}
              <Link to="/register">Sign Up</Link>
            </p>
          </div>
        )}
      </div>

      <section className="manage-container">
        <div className="manage-header">
          <h2>Manage Shows &amp; Movies</h2>
          <div className="profile-actions">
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
        </div>

        <div className="manage-grid">
          <div className="manage-column">
            <h3>Shows ({showsList.length})</h3>
            {showsList.length === 0 ? (
              <p className="detail-meta">No shows in catalog.</p>
            ) : (
              <ul className="manage-list">
                {showsList.map((show) => (
                  <li key={show.id} className="manage-item">
                    <div className="manage-item-info">
                      <strong>{show.title}</strong>
                      <span>{show.meta}</span>
                    </div>
                    <div className="manage-item-actions">
                      <button
                        type="button"
                        className="manage-edit-btn"
                        onClick={() => openEdit(show)}
                      >
                        Modify Show
                      </button>
                      <button
                        type="button"
                        className="manage-delete-btn"
                        onClick={() => dispatch(deleteItem(show.id))}
                      >
                        Delete Show
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="manage-column">
            <h3>Movies ({moviesList.length})</h3>
            {moviesList.length === 0 ? (
              <p className="detail-meta">No movies in catalog.</p>
            ) : (
              <ul className="manage-list">
                {moviesList.map((movie) => (
                  <li key={movie.id} className="manage-item">
                    <div className="manage-item-info">
                      <strong>{movie.title}</strong>
                      <span>{movie.meta}</span>
                    </div>
                    <div className="manage-item-actions">
                      <button
                        type="button"
                        className="manage-edit-btn"
                        onClick={() => openEdit(movie)}
                      >
                        Modify Movie
                      </button>
                      <button
                        type="button"
                        className="manage-delete-btn"
                        onClick={() => dispatch(deleteItem(movie.id))}
                      >
                        Delete Movie
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      <CatalogFormModal
        isOpen={modalState.isOpen}
        mode={modalState.mode}
        defaultType={modalState.defaultType}
        initialItem={modalState.initialItem}
        onClose={() =>
          setModalState({
            isOpen: false,
            mode: "add",
            defaultType: "movie",
            initialItem: null,
          })
        }
      />
    </div>
  );
}
