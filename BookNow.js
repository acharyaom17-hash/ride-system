import "./BookNow.css";

import { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
} from "react-leaflet";
import { useNavigate } from "react-router-dom";

function BookNow() {
  const [nearbyPlaces, setNearbyPlaces] = useState([]);

  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [pickupResults, setPickupResults] = useState([]);
  const [dropResults, setDropResults] = useState([]);
  const [poiMarkers, setPoiMarkers] = useState([]);

  const [pickupCoords, setPickupCoords] = useState(null);
  const [dropCoords, setDropCoords] = useState(null);
  const [mapCenter, setMapCenter] = useState([22.2587, 71.1924]); // Gujarat default

  const [routeCoords, setRouteCoords] = useState([]);
  const [distance, setDistance] = useState(0);

  const navigate = useNavigate();

  const fetchNearbyPlaces = async (lat, lon) => {
  const query = `
    [out:json];
    (
      node["amenity"="restaurant"](around:1200,${lat},${lon});
      node["amenity"="school"](around:1200,${lat},${lon});
      node["amenity"="hospital"](around:1200,${lat},${lon});
      node["tourism"="hotel"](around:1200,${lat},${lon});
    );
    out;
  `;

  const res = await fetch(
    "https://overpass-api.de/api/interpreter",
    {
      method: "POST",
      body: query,
    }
  );

  const data = await res.json();

  const places = data.elements.map((el) => ({
    name: el.tags.name || "Unnamed place",
    type:
      el.tags.amenity ||
      el.tags.tourism ||
      "place",
  }));

  setNearbyPlaces(places.slice(0, 6)); // show top 6
};

  const searchLocation = async (query, setResults) => {
    if (!query || query.length < 2) {
      setResults([]);
      return;
    }

    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${query}&limit=5&countrycodes=in`
    );
    const data = await res.json();
    setResults(data);
  };

  // Current location
  const useCurrentLocation = () => {
  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;

      setPickupCoords([lat, lon]);
      setMapCenter([lat, lon]); // move map
      fetchNearbyPOI(lat, lon);


      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
      );
      const data = await res.json();

      setPickup(data.display_name);
    },
    () => alert("Location access denied")
  );
};
const fetchNearbyPOI = async (lat, lon) => {
  const query = `
    [out:json];
    (
      node["amenity"="restaurant"](around:1500,${lat},${lon});
      node["amenity"="school"](around:1500,${lat},${lon});
      node["amenity"="hospital"](around:1500,${lat},${lon});
    );
    out;
  `;

  const res = await fetch(
    "https://overpass-api.de/api/interpreter",
    {
      method: "POST",
      body: query,
    }
  );

  const data = await res.json();

  const markers = data.elements.map((el) => ({
    lat: el.lat,
    lon: el.lon,
    name: el.tags.name || "Place",
  }));

  setPoiMarkers(markers);
};

  // Fetch route when both points exist
  useEffect(() => {
    if (!pickupCoords || !dropCoords) return;

    const fetchRoute = async () => {
      try {
        const route = await fetch(
          `https://router.project-osrm.org/route/v1/driving/${pickupCoords[1]},${pickupCoords[0]};${dropCoords[1]},${dropCoords[0]}?overview=full&geometries=geojson`
        ).then((res) => res.json());

        const coords =
          route.routes[0].geometry.coordinates.map(
            (c) => [c[1], c[0]]
          );

        setRouteCoords(coords);

        const distKm =
          route.routes[0].distance / 1000;
        setDistance(distKm);
      } catch (err) {
        console.log(err);
      }
    };

    fetchRoute();
  }, [pickupCoords, dropCoords]);
  useEffect(() => {
  if (routeCoords.length > 0) {
    setMapCenter(routeCoords[0]);
  }
}, [routeCoords]);


  // Simple price logic
  const price = Math.max(40, distance * 10);

  

  const handleContinue = () => {
  if (!pickupCoords || !dropCoords) {
    alert("Select pickup and drop from suggestions");
    return;
  }

  if (routeCoords.length === 0) {
    alert("Route not ready yet. Please wait.");
    return;
  }

  navigate("/book-details", {
    state: {
      pickup,
      drop,
      distance,
      route: routeCoords,
    },
  });
};


  return (
    <div className="book-page">
      {/* MAP */}
    <MapContainer
  center={mapCenter}
  zoom={13}
  className="map-bg"
>
  {poiMarkers.map((poi, index) => (
  <Marker
    key={index}
    position={[poi.lat, poi.lon]}
  />
))}


        <TileLayer
  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
/>


        {pickupCoords && <Marker position={pickupCoords} />}
        {dropCoords && <Marker position={dropCoords} />}
        {routeCoords.length > 0 && (
  <Polyline
    positions={routeCoords}
    pathOptions={{ color: "blue", weight: 5 }}
  />
)}

      </MapContainer>
{nearbyPlaces.length > 0 && (
  <div className="nearby-panel">
    <h4>Nearby places</h4>

    {nearbyPlaces.map((place, index) => (
      <div key={index} className="nearby-item">
        <span className="place-type">
          {place.type}
        </span>
        <span className="place-name">
          {place.name}
        </span>
      </div>
    ))}
  </div>
)}

      {/* LOCATION CARD */}
      <div className="location-card">
        <h2>Where are you going?</h2>

        {/* PICKUP */}
        <div className="auto-box">
          <input
            placeholder="Pickup location"
            value={pickup}
            onChange={(e) => {
              setPickup(e.target.value);
              searchLocation(e.target.value, setPickupResults);
            }}
          />

          <span
            className="loc-icon"
            onClick={useCurrentLocation}
          >
            📍
          </span>

          {pickupResults.length > 0 && (
            <div className="suggestions">
              {pickupResults.map((place) => (
                <div
                  key={place.place_id}
                  onClick={() => {
                    setPickup(place.display_name);
                    setPickupCoords([
                      parseFloat(place.lat),
                      parseFloat(place.lon),
                    ]);
                    setPickupResults([]);
                  }}
                >
                  {place.display_name}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* DROP */}
        <div className="auto-box">
          <input
            placeholder="Drop location"
            value={drop}
            onChange={(e) => {
              setDrop(e.target.value);
              searchLocation(e.target.value, setDropResults);
            }}
          />

          {dropResults.length > 0 && (
            <div className="suggestions">
              {dropResults.map((place) => (
                <div
                  key={place.place_id}
                  onClick={() => {
                    setDrop(place.display_name);
                    setDropCoords([
                      parseFloat(place.lat),
                      parseFloat(place.lon),
                    ]);
                    setDropResults([]);
                  }}
                >
                  {place.display_name}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Distance + price preview */}
        {distance > 0 && (
          <div className="price-preview">
            <span>{distance.toFixed(1)} km</span>
            <strong>₹{price.toFixed(0)}</strong>
          </div>
        )}
      </div>

      {/* CONTINUE BUTTON */}
      <div className="bottom-bar">
        <button onClick={handleContinue}>
          Continue
        </button>
      </div>
    </div>
  );
}



export default BookNow;
