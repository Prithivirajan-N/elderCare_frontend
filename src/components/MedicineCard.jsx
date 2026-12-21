import { Trash2 } from "lucide-react";
export default function MedicineCard({
  id,
  name,
  date,
  time,
  status = "pending",
  onTaken,
  onDelete
}) {
  const taken = status === "taken";

  return (
    <div className="list-card">
      <span>💊</span>

      <div>
        <b>{name}</b>
        <small>{date}</small>
      </div>

      <strong>{taken ? "Taken ✓" : time}</strong>

      {!taken && (
        <button
          type="button"
          className="btn primary"
          onClick={() => onTaken(id)}
        >
          Mark Taken
        </button>
      )}

      <button
        type="button"
        onClick={() => onDelete(id)}
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}
