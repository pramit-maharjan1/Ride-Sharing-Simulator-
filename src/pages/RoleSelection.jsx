import { useNavigate } from "react-router-dom";

export default function RoleSelection() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Select Role</h1>

      <button onClick={() => navigate("/rider")}>
        Rider
      </button>

      <br />
      <br />

      <button onClick={() => navigate("/driver")}>
        Driver
      </button>
    </div>
  );
}