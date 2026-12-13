import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "../components/Navbar";
import CatalogFormModal from "../components/CatalogFormModal";
import {
  deleteItem,
  toggleMyList,
  toggleReminder,
} from "../store/catalogSlice";

const DEFAULT_VIDEO_URL =
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

const DEFAULT_EPISODES = [
  {
    id: "ep-1",
    number: 1,
    title: "Episode 1: The Beginning",
    duration: "48m",
    summary: "The story opens with high stakes and an unexpected turn.",
    videoUrl: DEFAULT_VIDEO_URL,
  },
  {
    id: "ep-2",
    number: 2,
    title: "Episode 2: Hidden Rules",
    duration: "52m",
    summary: "New alliances form as tensions rise across every move.",
    videoUrl: DEFAULT_VIDEO_URL,
  },
  {
    id: "ep-3",
    number: 3,
    title: "Episode 3: Turning Point",
    duration: "46m",
    summary: "Secrets come to light and every decision changes the game.",
    videoUrl: DEFAULT_VIDEO_URL,
  },
];

export default function ShowDetail() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const videoRef = useRef(null);

  const items = useSelector((state) => state.catalog.items);
  const myList = useSelector((state) => state.catalog.myList);
  const reminders = useSelector((state) => state.catalog.reminders);

  const [isPlaying, setIsPlaying] = useState(false);
  const [activeEpisode, setActiveEpisode] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const show = items.find((item) => String(item.id) === String(id));

  const isComingSoon =
    show?.category === "coming" ||
    String(show?.id || "").toLowerCase().startsWith("coming-");

  const isMovie =
    show?.type === "movie" ||
    String(show?.id || "").toLowerCase().includes("movie") ||
    String(show?.badge || "").toUpperCase() === "MOVIE";

  useEffect(() => {
    setIsPlaying(searchParams.get("trailer") === "1");
    setActiveEpisode(null);
  }, [id, searchParams]);

  const episodesList =
    !show || isComingSoon
      ? []
      : isMovie
        ? [
          {
            ...(show.episodes?.[0] || {
              id: `${show.id}-ep-1`,
              number: 1,
              title: `${show.title} — Full Film`,
              duration: "2h 05m",
              summary:
                show.description ||
                `Watch the full feature film ${show.title} in high quality.`,
            }),
            videoUrl:
              show.episodes?.[0]?.videoUrl ||
              show.videoUrl ||
              DEFAULT_VIDEO_URL,
          },
        ]
        : (show.episodes?.length ? show.episodes : DEFAULT_EPISODES).map(
          (ep, index) => ({
            ...ep,
            id: ep.id || `ep-${index + 1}`,
            videoUrl: ep.videoUrl || show.videoUrl || DEFAULT_VIDEO_URL,
          })
        );

  const ratingValue = show?.rating || "8.7 / 10";
  const isLiked = show ? myList.includes(show.id) : false;
  const isReminded = show ? reminders.includes(show.id) : false;

  const currentVideoUrl =
    activeEpisode?.videoUrl || show?.videoUrl || DEFAULT_VIDEO_URL;

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (isPlaying) {
      videoEl.load();
      videoEl.play().catch(() => { });
    } else {
      videoEl.pause();
    }
  }, [isPlaying, activeEpisode]);

  const handlePlayEpisode = (episode) => {
    setActiveEpisode(episode);
    setIsPlaying(true);
    setTimeout(() => {
      videoRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);
  };

  const handleDelete = () => {
    if (!show) return;
    dispatch(deleteItem(show.id));
    navigate("/");
  };

  return (
    <div className="detail-page">
      <Navbar />

      <div className="detail-container">
        <button
          type="button"
          className="detail-back-btn"
          onClick={() => navigate("/")}
        >
          Back to Home
        </button>

        {show ? (
          <>
            <div className="detail-content">
              <div className="detail-poster-box">
                <img
                  src={show.posterUrl || show.imageUrl}
                  alt={show.title}
                  className="detail-poster"
                />
              </div>

              <div className="detail-info">
                <div className="detail-top-row">
                  {show.badge && <span className="hero-badge">{show.badge}</span>}
                  <span className="detail-rating-badge">
                    Rating: {ratingValue}
                  </span>
                </div>

                <h1 className="detail-title">{show.title}</h1>

                {show.meta && <p className="detail-meta">{show.meta}</p>}
                {show.releaseInfo && (
                  <p className="detail-release">{show.releaseInfo}</p>
                )}

                <p className="detail-description">
                  {show.description ||
                    `Watch ${show.title} in high quality and explore episodes, cast highlights, and release updates.`}
                </p>

                <div className="detail-actions">
                  <button
                    type="button"
                    className="hero-play-btn"
                    onClick={() => {
                      if (isComingSoon) {
                        setActiveEpisode(null);
                        setIsPlaying((prev) => !prev);
                      } else {
                        setActiveEpisode(episodesList[0] || null);
                        setIsPlaying((prev) => !prev);
                      }
                    }}
                  >
                    {isComingSoon
                      ? isPlaying
                        ? "Playing Trailer"
                        : "Play Trailer"
                      : isPlaying
                        ? "Playing Now"
                        : "Play"}
                  </button>

                  <button
                    type="button"
                    className={`detail-like-btn ${isLiked ? "active" : ""}`}
                    onClick={() => dispatch(toggleMyList(show.id))}
                  >
                    {isLiked ? "Liked" : "Like"}
                  </button>

                  <button
                    type="button"
                    className={`detail-reminder-btn ${isReminded ? "active" : ""}`}
                    onClick={() => dispatch(toggleReminder(show.id))}
                  >
                    {isReminded ? "Reminder set" : "Remind Me"}
                  </button>

                  <button
                    type="button"
                    className="manage-edit-detail-btn"
                    onClick={() => setIsEditing(true)}
                  >
                    {isMovie ? "Modify Movie" : "Modify Show"}
                  </button>

                  <button
                    type="button"
                    className="manage-delete-detail-btn"
                    onClick={handleDelete}
                  >
                    {isMovie ? "Delete Movie" : "Delete Show"}
                  </button>
                </div>
              </div>
            </div>

            {isPlaying && (
              <section className="video-player-section">
                <div className="detail-player-top">
                  {isComingSoon ? (
                    <p>
                      Now playing trailer: <strong>{show.title}</strong> —
                      Official Trailer ({show.releaseInfo || "Coming Soon"})
                    </p>
                  ) : (
                    <p>
                      Now streaming: <strong>{show.title}</strong>
                      {activeEpisode
                        ? ` — Ep. ${activeEpisode.number}: ${activeEpisode.title}`
                        : ""}
                    </p>
                  )}

                  <button
                    type="button"
                    className="close-player-btn"
                    onClick={() => setIsPlaying(false)}
                  >
                    Close
                  </button>
                </div>

                <video
                  ref={videoRef}
                  src={currentVideoUrl}
                  poster={show.imageUrl}
                  controls
                  className="detail-video-player"
                />
              </section>
            )}

            {episodesList.length > 0 && (
              <section className="episodes-section">
                <h2 className="episodes-heading">
                  {isMovie ? "Episode" : "Episodes"}
                </h2>

                <div className="episodes-list">
                  {episodesList.map((ep) => {
                    const isCurrent = activeEpisode?.id === ep.id && isPlaying;

                    return (
                      <div
                        key={ep.id}
                        className={`episode-card ${isCurrent ? "playing" : ""}`}
                      >
                        <div className="episode-main">
                          <span className="episode-num">Ep. {ep.number}</span>
                          <div>
                            <h3 className="episode-title">{ep.title}</h3>
                            <p className="episode-summary">{ep.summary}</p>
                          </div>
                        </div>

                        <div className="episode-meta-actions">
                          <span className="episode-duration">{ep.duration}</span>
                          <button
                            type="button"
                            className="episode-play-btn"
                            onClick={() => handlePlayEpisode(ep)}
                          >
                            {isCurrent ? "Playing" : "Play"}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            <CatalogFormModal
              isOpen={isEditing}
              mode="edit"
              defaultType={isMovie ? "movie" : "show"}
              initialItem={show}
              onClose={() => setIsEditing(false)}
            />
          </>
        ) : (
          <p className="error">Show not found.</p>
        )}
      </div>
    </div>
  );
}