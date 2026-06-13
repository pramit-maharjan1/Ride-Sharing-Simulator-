import { useEffect, useState } from "react";
import { db } from "../services/firebase";
import { ref, onValue, update } from "firebase/database";
import { saveRideHistory } from "../services/historyApi";
import MapView from "../components/MapView";

export default function Driver() {
  const [rideRequest, setRideRequest] = useState(null);
  const [driverPosition, setDriverPosition] = useState(null);

  // 🚗 REAL-TIME FIREBASE LISTENER
  useEffect(() => {
    const rideRef = ref(db, "rides");

    const unsubscribe = onValue(rideRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setRideRequest(null);
        return;
      }

      const ridesArray = Object.entries(data).map(([id, value]) => ({
        id,
        ...value,
      }));

      const latestRide = ridesArray[ridesArray.length - 1];

      setRideRequest(latestRide);
    });

    return () => unsubscribe();
  }, []);

  // 🚕 Accept Ride
  const acceptRide = async () => {
    if (!rideRequest) return;

    const rideRef = ref(db, `rides/${rideRequest.id}`);

    await update(rideRef, {
      status: "ACTIVE",
    });

    alert("Ride Accepted");
  };

  // ❌ Reject Ride
  const rejectRide = async () => {
    if (!rideRequest) return;

    const rideRef = ref(db, `rides/${rideRequest.id}`);

    await update(rideRef, {
      status: "REJECTED",
    });

    await saveRideHistory({
      pickup: rideRequest.pickup,
      destination: rideRequest.destination,
      status: "REJECTED",
      createdAt: rideRequest.createdAt,
    });

    alert("Ride Rejected");
  };

  // ✅ Complete Ride
  const completeRide = async () => {
    if (!rideRequest) return;

    const rideRef = ref(db, `rides/${rideRequest.id}`);

    await update(rideRef, {
      status: "COMPLETED",
    });

    await saveRideHistory({
      pickup: rideRequest.pickup,
      destination: rideRequest.destination,
      status: "COMPLETED",
      createdAt: rideRequest.createdAt,
    });

    alert("Ride Completed");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Driver Dashboard</h1>

      {driverPosition && (
        <MapView
          position={driverPosition}
          label="Driver Location"
        />
      )}

      <br />

      {!rideRequest && <p>No ride requests yet...</p>}

      {rideRequest && (
        <div
          style={{
            border: "1px solid black",
            padding: "10px",
            marginTop: "10px",
          }}
        >
          <h3>Ride Request</h3>

          <p>
            <b>Pickup:</b> {rideRequest.pickup}
          </p>

          <p>
            <b>Destination:</b> {rideRequest.destination}
          </p>

          <p>
            <b>Status:</b> {rideRequest.status}
          </p>

          {rideRequest.pickupCoordinates && (
            <MapView
              position={rideRequest.pickupCoordinates}
              label="Pickup Location"
            />
          )}

          <br />

          <button onClick={acceptRide}>
            Accept
          </button>

          <button onClick={rejectRide}>
            Reject
          </button>

          <button onClick={completeRide}>
            Complete Ride
          </button>
        </div>
      )}
    </div>
  );
} 