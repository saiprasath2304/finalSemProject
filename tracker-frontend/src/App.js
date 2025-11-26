import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import axios from "axios";
import L from "leaflet";

const markerIcon = new L.Icon({
  iconUrl:
    "https://cdn-icons-png.flaticon.com/512/854/854878.png",
  iconSize: [40, 40],
});

export default function App() {
  const [locations, setLocations] = useState([]);

  const fetchData = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/location/");
      console.log(res);
      setLocations(res.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000); // refresh every 5s
    return () => clearInterval(interval);
  }, []);

  if (locations.length === 0)
    return (
      <div className="flex items-center justify-center h-screen text-gray-500 text-xl">
        Waiting for GPS data...
      </div>
    );

  const last = locations[locations.length - 1]; // latest coordinate

  return (
    <div className="h-screen w-screen bg-gray-100">
      <h1 className="text-2xl font-bold text-center p-4 bg-indigo-600 text-white shadow-md">
        GPS Tracker Dashboard
      </h1>
      <MapContainer
        center={[last.latitude, last.longitude]}
        zoom={14}
        style={{ height: "90vh", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="© OpenStreetMap contributors"
        />
        {locations.map((loc, i) => (
          <Marker
            key={i}
            position={[loc.latitude, loc.longitude]}
            icon={markerIcon}
          >
            <Popup>
              <b>Device:</b> {loc.device_id}
              <br />
              <b>Lat:</b> {loc.latitude.toFixed(5)} <br />
              <b>Lon:</b> {loc.longitude.toFixed(5)} <br />
              <b>Time:</b> {new Date(loc.timestamp).toLocaleTimeString()}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
