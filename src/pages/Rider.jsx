import { useState } from "react";
import { db } from "../services/firebase";
import { ref, push } from "firebase/database";
import MapView from "../components/MapView";

export default function Rider() {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");

  // 🗺️ REAL selected pickup location
  const [position, setPosition] = useState([27.7172, 85.3240]);

  // 🗺️ handle map click (we pass this to MapView)
  const handleMapClick = (coords) => {
    setPosition(coords);
  };

  const handleRequestRide = () => {
    if (!pickup || !destination) {
      alert("Please enter pickup and destination");
      return;
    }

    const rideData = {
      pickup,
      destination,
      pickupCoordinates: position,
      status: "REQUESTING",
      createdAt: Date.now(),
    };

    push(ref(db, "rides"), rideData)
  .then(() => console.log("Ride saved"))
  .catch((err) => console.error("Firebase error:", err));

    alert("Ride Requested Successfully!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Rider Dashboard</h1>

      {/* 🗺️ Interactive Map */}
      <MapView
        position={position}
        label="Click to select pickup location"
        onMapClick={handleMapClick}
      />

      <br />

      {/* Pickup Input */}
      <div>
        <label>Pickup Location</label>
        <br />
        <input
          type="text"
          placeholder="Enter pickup location"
          value={pickup}
          onChange={(e) => setPickup(e.target.value)}
        />
      </div>

      <br />

      {/* Destination Input */}
      <div>
        <label>Destination</label>
        <br />
        <input
          type="text"
          placeholder="Enter destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />
      </div>

      <br />

      <button onClick={handleRequestRide}>
        Request Ride
      </button>
    </div>
  );
}