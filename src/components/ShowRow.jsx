import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleReminder } from "../store/catalogSlice";

export default function ShowRow({ title, shows = [], variant = "play" }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const reminders = useSelector((state) => state.catalog.reminders);

  if (!shows.length) return null;

  const handleOpenDetail = (item, autoplayTrailer = false) => {
    const suffix = autoplayTrailer ? "?trailer=1" : "";
    navigate(`/show/${item.id}${suffix}`);
  };

  return (
    <section className="show-row">
      <h2 className="row-title">{title}</h2>

      <div className="row-list">
        {shows.map((item) => {
          const isReminded = reminders.includes(item.id);
          const isComing =
            item.category === "coming" ||
            String(item.id || "").toLowerCase().startsWith("coming-");

          return (
            <div
              key={item.id}
              className="show-card"
              onClick={() => handleOpenDetail(item, false)}
            >
              <img
                src={item.posterUrl || item.imageUrl}
                alt={item.title}
                className="show-card-img"
                loading="lazy"
              />

              <div className="show-card-body">
                <p className="show-card-title">{item.title}</p>

                {variant === "reminder" ? (
                  <div className="show-card-manage">
                    <button
                      type="button"
                      className="show-card-btn play-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenDetail(item, true);
                      }}
                    >
                      Play
                    </button>
                    <button
                      type="button"
                      className={`show-card-btn reminder-btn${isReminded ? " active" : ""}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        dispatch(toggleReminder(item.id));
                      }}
                    >
                      {isReminded ? "✓ Reminded" : "Remind Me"}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="show-card-btn play-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenDetail(item, isComing);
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
