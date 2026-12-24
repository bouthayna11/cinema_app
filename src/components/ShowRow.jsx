import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleReminder } from "../store/catalogSlice";

export default function ShowRow({ title, shows = [], variant = "play" }) {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [failedImages, setFailedImages] = useState({});

    const reminders = useSelector((state) => state.catalog.reminders);

    if (shows.length === 0) return null;

    return (
        <section className="show-row">
            <h2 className="row-title">{title}</h2>

            <div className="row-list">
                {shows.map((item) => {
                    const isReminded = reminders.includes(item.id);
                    const isComing = item.category === "coming";
                    const image = item.posterUrl || item.imageUrl;
                    const showFallback = !image || failedImages[item.id];

                    return (
                        <div
                            key={item.id}
                            className="show-card"
                            onClick={() => navigate(`/show/${item.id}`)}
                        >
                            {!showFallback ? (
                                <div className="show-card-media">
                                    <img
                                        src={image}
                                        alt={item.title}
                                        className="show-card-img"
                                        loading="lazy"
                                        referrerPolicy="no-referrer"
                                        onError={() =>
                                            setFailedImages((prev) => ({
                                                ...prev,
                                                [item.id]: true,
                                            }))
                                        }
                                    />
                                    <span className="show-card-badge">
                                        {item.badge || (item.type === "movie" ? "MOVIE" : "SERIES")}
                                    </span>
                                </div>
                            ) : (
                                <div className="show-card-placeholder">
                                    <span className="show-card-badge">
                                        {item.badge || (item.type === "movie" ? "MOVIE" : "SERIES")}
                                    </span>
                                    <div className="placeholder-play">▶</div>
                                    <p className="placeholder-title">{item.title}</p>
                                </div>
                            )}

                            <div className="show-card-body">
                                <p className="show-card-title">
                                    {item.title}
                                </p>

                                {variant === "reminder" ? (
                                    <button
                                        className={`show-card-btn reminder-btn ${isReminded ? "active" : ""
                                            }`}
                                        onClick={(e) => {

                                            dispatch(toggleReminder(item.id));
                                        }}
                                    >
                                        {isReminded ? "✓ Reminded" : "Remind Me"}
                                    </button>
                                ) : (
                                    <button
                                        className="show-card-btn play-btn"
                                        onClick={(e) => {


                                            if (isComing) {
                                                navigate(`/show/${item.id}?trailer=1`);
                                            } else {
                                                navigate(`/show/${item.id}`);
                                            }
                                        }}
                                    >
                                        {isComing ? "Play Trailer" : "Play"}
                                    </button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}