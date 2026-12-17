import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleReminder } from "../store/catalogSlice";

export default function ShowRow({ title, shows = [], variant = "play" }) {
    const navigate = useNavigate();
    const dispatch = useDispatch();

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

                    return (
                        <div
                            key={item.id}
                            className="show-card"
                            onClick={() => navigate(`/show/${item.id}`)}
                        >
                            {image ? (
                                <img
                                    src={image}
                                    alt={item.title}
                                    className="show-card-img"
                                />
                            ) : (
                                <div className="show-card-placeholder">
                                    <span>▶</span>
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
                                            e.stopPropagation();
                                            dispatch(toggleReminder(item.id));
                                        }}
                                    >
                                        {isReminded ? "✓ Reminded" : "Remind Me"}
                                    </button>
                                ) : (
                                    <button
                                        className="show-card-btn play-btn"
                                        onClick={(e) => {
                                            e.stopPropagation();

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