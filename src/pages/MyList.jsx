import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "../components/Navbar";
import ShowRow from "../components/ShowRow";

export default function MyList() {
  const items = useSelector((state) => state.catalog.items);
  const myListIds = useSelector((state) => state.catalog.myList);
  const reminderIds = useSelector((state) => state.catalog.reminders);

  const savedItems = items.filter((item) => myListIds.includes(item.id));
  const remindedItems = items.filter((item) => reminderIds.includes(item.id));

  return (
    <div className="inner-page">
      <Navbar />
      {savedItems.length === 0 && remindedItems.length === 0 ? (
        <div className="detail-empty">
          <h2>Your list is empty</h2>
          <p className="detail-meta">
            Add titles to My Netflix or set reminders on upcoming shows.
          </p>
          <Link to="/" className="hero-play-btn">
            Explore Home
          </Link>
        </div>
      ) : (
        <>
          {savedItems.length > 0 && (
            <ShowRow title="My Netflix" shows={savedItems} variant="play" />
          )}
          {remindedItems.length > 0 && (
            <ShowRow
              title="Reminders"
              shows={remindedItems}
              variant="reminder"
            />
          )}
        </>
      )}
    </div>
  );
}
