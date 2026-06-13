import { useEffect, useState } from "react";
import { getRideHistory } from "../services/historyApi";

export default function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getRideHistory();
      setHistory(data);
    };

    fetchData();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Ride History</h1>

      {history.length === 0 && <p>No history found</p>}

      {history.map((ride) => (
        <div
          key={ride.id}
          style={{
            border: "1px solid black",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <p><b>Pickup:</b> {ride.pickup}</p>
          <p><b>Destination:</b> {ride.destination}</p>
          <p><b>Status:</b> {ride.status}</p>
        </div>
      ))}
    </div>
  );
}