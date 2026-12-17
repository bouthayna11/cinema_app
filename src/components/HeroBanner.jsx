import { useNavigate, useNavigate } from "react-router-dom";
export default function HeroBanner({ show }) {
    const navigate = useNavigate();
    const handlePlayClick = () => {
        navigate(`/show/${show.id}`)
    }

    return (
        <section
            className="hero-banner"
            style={{ backgroundImage: `url(${show.imageUrl})` }}
        >
            <div className="hero-overlay">
                <div className="hero-info">
                    <span className="hero-badge">{show.badge}</span>
                    <h1 className="hero-title">{show.title}</h1>
                    <p className="hero-meta">{show.meta}</p>

                    <div className="hero-actions">
                        <button
                            type="button"
                            className="hero-play-btn"
                            onClick={handlePlayClick}
                        >
                            ▶ Play
                        </button>
                    </div>
                </div>

                <div className="hero-right-tag">
                    <span>📅 {show.releaseInfo}</span>
                </div>
            </div>
        </section>
    );
}