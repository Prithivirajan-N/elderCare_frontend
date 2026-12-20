
import { Siren } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function SOSButton() {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      className="big-action sos-action"
      onClick={() => navigate("/sos")}
    >
      <Siren size={42} />
      <strong>SOS</strong>
      <span>Emergency Tap for help →</span>
    </button>
  );
}
