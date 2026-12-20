
import { useState } from "react";

export default function MedicineCard({
  name,
  date,
  time,
  icon = "💊",
  onTaken
}) {
  const [taken, setTaken] = useState(false);

  function handleTaken() {
    setTaken(true);
    if (onTaken) {
      onTaken(name);
    }
  }

  return (
    <div className="list-card">
      <span>{icon}</span>

      <div>
        <b>{name}</b>
        <small>{date}</small>
      </div>

      <strong>{taken ? "Taken ✓" : time}</strong>

      {!taken && (
        <button
          type="button"
          className="btn primary"
          onClick={handleTaken}
        >
          Take
        </button>
      )}
    </div>
  );
}
