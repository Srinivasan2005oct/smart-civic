import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

// Custom icons
const pendingIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/yellow-dot.png",
  iconSize: [32, 32]
});

const progressIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png",
  iconSize: [32, 32]
});

const resolvedIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/green-dot.png",
  iconSize: [32, 32]
});

function ComplaintMap({ complaints }) {

  const center = complaints.length
    ? [complaints[0].latitude, complaints[0].longitude]
    : [9.18, 77.86];

  const getIcon = (status) => {

    if (status === "Resolved") return resolvedIcon;
    if (status === "In Progress") return progressIcon;

    return pendingIcon;

  };

  return (
    <MapContainer
      center={center}
      zoom={13}
      style={{ height: "420px", width: "100%", marginTop: "20px" }}
    >

      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {complaints.map((c) => (

        <Marker
          key={c._id}
          position={[c.latitude, c.longitude]}
          icon={getIcon(c.status)}
        >

          <Popup>

            <b>{c.category}</b> <br/>

            Status: {c.status} <br/>

            📍 {c.latitude.toFixed(4)}, {c.longitude.toFixed(4)}

          </Popup>

        </Marker>

      ))}

    </MapContainer>
  );
}

export default ComplaintMap;