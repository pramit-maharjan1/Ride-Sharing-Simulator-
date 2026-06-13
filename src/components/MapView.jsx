import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";

// 📍 Handles click events on map
function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click(e) {
      const coords = [e.latlng.lat, e.latlng.lng];
      onMapClick(coords);
    },
  });

  return null;
}

export default function MapView({ position, label, onMapClick }) {
  return (
    <MapContainer
      center={position}
      zoom={13}
      style={{ height: "300px", width: "100%" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {/* Click handler */}
      {onMapClick && <MapClickHandler onMapClick={onMapClick} />}

      {/* Marker */}
      <Marker position={position} />

      {/* Optional label (simple) */}
      <div style={{ position: "absolute", zIndex: 1000 }}>
        {label}
      </div>
    </MapContainer>
  );
}