import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Polyline } from "react-leaflet";
import "./RideOptions.css";



function RideOptions() {
  const location = useLocation();
  const navigate = useNavigate();

  const pickup = location.state?.pickup;
  const drop = location.state?.drop;

  const [routeCoords, setRouteCoords] = useState([]);
  const [distance, setDistance] = useState(0);
  const [selectedRide, setSelectedRide] = useState("Bike");

  useEffect(() => {
    if (!pickup || !drop) return;

    const fetchRoute = async () => {
      try {
        const pickupQuery = encodeURIComponent(pickup);
        const dropQuery = encodeURIComponent(drop);

        const geoPickupRes = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${pickupQuery}`
        );
        const geoPickup = await geoPickupRes.json();

        const geoDropRes = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${dropQuery}`
        );
        const geoDrop = await geoDropRes.json();

        if (!geoPickup.length || !geoDrop.length) {
          alert("Location not found");
          return;
        }

        const pLat = parseFloat(geoPickup[0].lat);
        const pLon = parseFloat(geoPickup[0].lon);
        const dLat = parseFloat(geoDrop[0].lat);
        const dLon = parseFloat(geoDrop[0].lon);

        const routeRes = await fetch(
          `https://router.project-osrm.org/route/v1/driving/${pLon},${pLat};${dLon},${dLat}?overview=full&geometries=geojson`
        );

        const routeData = await routeRes.json();

        const coords =
          routeData.routes[0].geometry.coordinates.map(
            (c) => [c[1], c[0]]
          );

        setRouteCoords(coords);

        const distKm =
          routeData.routes[0].distance / 1000;
        setDistance(distKm);
      } catch (err) {
        console.error(err);
      }
    };

    fetchRoute();
  }, [pickup, drop]);

  const rides = [
  {
    name: "Bike",
    icon: "🏍️",
    price: distance * 8,
    time: Math.round(distance * 2),
  },
  {
    name: "Auto",
    icon: "🛺",
    price: distance * 12,
    time: Math.round(distance * 1.8),
  },
  {
    name: "Car",
    icon: "🚗",
    price: distance * 18,
    time: Math.round(distance * 1.5),
  },
];

  return (
    <div className="ride-page">
      <div className="ride-map">
        <MapContainer
          center={[21.1702, 72.8311]}
          zoom={13}
          className="map-container"
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          {routeCoords.length > 0 && (
            <Polyline
              positions={routeCoords}
              color="blue"
              weight={5}
            />
          )}
        </MapContainer>
      </div>

      <div className="ride-options">
        <h2>Choose your ride</h2>

        <p className="distance">
          Distance: {distance.toFixed(2)} km
        </p>

        {rides.map((ride) => (
          <div
            key={ride.name}
            className={`ride-card ${
              selectedRide === ride.name
                ? "active"
                : ""
            }`}
            onClick={() =>
              setSelectedRide(ride.name)
            }
          >
           <div>
  {ride.icon} {ride.name}
</div>
            <div>
              {ride.time} min | ₹{ride.price.toFixed(0)}
            </div>
          </div>
        ))}

        <button
          className="confirm-btn"
          onClick={() =>
            navigate("/book-details", {
              state: {
                rideType: selectedRide,
                distance,
                pickup,
                drop,
              },
            })
          }
        >
          Confirm {selectedRide}
        </button>
      </div>
    </div>
  );
}

export default RideOptions;