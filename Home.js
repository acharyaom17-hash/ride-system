import "./Home.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { FaInstagram, FaWhatsapp, FaLinkedin } from "react-icons/fa";

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

function Home() {
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [pickupResults, setPickupResults] = useState([]);
  const [dropResults, setDropResults] = useState([]);
  const [position, setPosition] = useState([22.2587, 71.1924]); // Gujarat
  

  const navigate = useNavigate();
  const isLoggedIn =
  localStorage.getItem("token") !== null;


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

  // Current location button
  const useCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;

        setPosition([lat, lon]);

        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
        );
        const data = await res.json();

        setPickup(data.display_name);
      },
      () => alert("Location access denied")
    );
  };

  const handleSubmit = () => {
    if (!pickup || !drop) {
      alert("Enter both locations");
      return;
    }

   

    navigate("/rides", {
      state: { pickup, drop },
    });
  };

  return (
    <>
    <section className="hero">
  <div className="hero-content">

    <div className="hero-text">
      <h1>Smart Ride & Delivery</h1>
      <p>
        Book rides and deliver parcels with
        distance-based pricing across Gujarat.
      </p>
  
<img
  src="https://cdn-icons-png.flaticon.com/512/2972/2972185.png"
  alt="Bike"
  className="hero-vehicle"
/>
    </div>  
     

  <div className="booking-box">
  {/* PICKUP */}
  <div className="auto-box input-icon">
      <div className="input-frame">
    <input
      placeholder="Pickup location"
      value={pickup}
      onChange={(e) => {
        setPickup(e.target.value);
        searchLocation(
          e.target.value,
          setPickupResults
        );
      }}
    />

    {/* location icon */}
    <span
      className="loc-icon"
      onClick={useCurrentLocation}
      title="Use current location"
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
              setPickupResults([]);
            }}
          >
            {place.display_name}
          </div>
        ))}
      </div>
    )}
  </div>
  </div>

  {/* DROP */}
  <div className="auto-box">
      <div className="input-frame">
    <input
      placeholder="Drop location"
      value={drop}
      onChange={(e) => {
        setDrop(e.target.value);
        searchLocation(
          e.target.value,
          setDropResults
        );
      }}
    />

    {dropResults.length > 0 && (
      <div className="suggestions">
        {dropResults.map((place) => (
          <div
            key={place.place_id}
            onClick={() => {
              setDrop(place.display_name);
              setDropResults([]);
            }}
          >
            {place.display_name}
          </div>
        ))}
      </div>
    )}
  </div>
</div>
    <button onClick={handleSubmit}>
    Check price
  </button>
</div>

        </div>
      </section>

     
      {/* GUJARAT INFO SECTION */}
<section className="gujarat-section">
  <div className="gujarat-container">

    {/* LEFT: MAP */}
    <div className="gujarat-map">
      <MapContainer
  center={[22.2587, 71.1924]}
  zoom={7}
  className="map-container"
>
  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

  {/* Major cities */}
  <Marker position={[23.0225, 72.5714]} /> {/* Ahmedabad */}
  <Marker position={[21.1702, 72.8311]} /> {/* Surat */}
  <Marker position={[22.3072, 73.1812]} /> {/* Vadodara */}
  <Marker position={[22.3039, 70.8022]} /> {/* Rajkot */}
  <Marker position={[21.7645, 72.1519]} /> {/* Bhavnagar */}
</MapContainer>

    </div>

    {/* RIGHT: TEXT */}
    <div className="gujarat-text">
      <h2>Ride across Gujarat with ease</h2>
      <p>
        Our platform connects riders and customers
        across major cities like Mehsana, Patan ,
        Ahmedabad, Kalol, and more.
      </p>

      <p>
        Whether you need a quick bike ride,
        an auto for daily travel, or a car for
        longer distances, our system provides
        instant pricing and reliable service.
      </p>

      <div className="gujarat-stats">
        <div>
          <h3>50+</h3>
          <span>Cities covered</span>
        </div>
        <div>
          <h3>24/7</h3>
          <span>Service availability</span>
        </div>
        <div>
          <h3>3</h3>
          <span>Ride types</span>
        </div>
      </div>
    </div>

  </div>
</section>
<section className="features">
  <h2>Why RideX?</h2>

  <div className="features-grid">
    <div className="feature">
      <span>⚡</span>
      <h4>Fast Booking</h4>
      <p>Book your ride in seconds with instant pricing.</p>
    </div>

    <div className="feature">
      <span>💰</span>
      <h4>Affordable</h4>
      <p>Best price guaranteed across Gujarat.</p>
    </div>

    <div className="feature">
      <span>🛡️</span>
      <h4>Safe Rides</h4>
      <p>Verified drivers and secure trips.</p>
    </div>
  </div>
</section>
{/* PROMO ADS SECTION */}
<div className="promo-section">

  <div className="promo-card">
    <h3>🚗 Book Ride</h3>
    <p>Bike, Auto, Car</p>
    <button onClick={() => navigate("/book")}>Book Now</button>
  </div>

  <div className="promo-card">
    <h3>📦 Delivery</h3>
    <p>Send parcels easily</p>
    <button onClick={() => navigate("/book")}>Send Now</button>
  </div>

  <div className="promo-card highlight">
    <h3>🎉 20% OFF</h3>
    <p>First ride discount</p>
    <button>Claim</button>
  </div>

</div>
<section className="stats-section">

  <h2>Trusted by thousands across Gujarat</h2>

  <div className="stats-grid">

    <div className="stat-card">
      <h3>⭐ 4.8</h3>
      <p>Average Rating</p>
    </div>

    <div className="stat-card">
      <h3>🚀 50+</h3>
      <p>Cities Covered</p>
    </div>

    <div className="stat-card">
      <h3>👥 10K+</h3>
      <p>Happy Users</p>
    </div>

    <div className="stat-card">
      <h3>⏱️ 2 Min</h3>
      <p>Booking Time</p>
    </div>

  </div>

</section>

 <footer className="footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <h3>RideX</h3>
          <p>
            Smart rides and delivery services across Gujarat.
          </p>

          {/* 🔥 SOCIAL MEDIA */}
         <div className="social-icons">
  <a href="#"><FaInstagram /></a>
  <a href="#"><FaWhatsapp /></a>
  <a href="#"><FaLinkedin /></a>
</div>
        </div>

        {/* Services */}
        <div className="footer-col">
          <h4>Services</h4>
          <p onClick={() => navigate("/book")}>Bike Ride</p>
          <p onClick={() => navigate("/book")}>Auto Ride</p>
          <p onClick={() => navigate("/book")}>Car Ride</p>
          <p onClick={() => navigate("/book")}>Delivery</p>
        </div>

        {/* Company */}
        <div className="footer-col">
          <h4>Company</h4>
          <p onClick={() => navigate("/about")}>About Us</p>
          <p>Careers</p>
          <p onClick={() => navigate("/help")}>Contact</p>
          <p>Blog</p>
        </div>

        {/* Support */}
        <div className="footer-col">
          <h4>Support</h4>
          <p onClick={() => navigate("/help")}>Help Center</p>
          <p>Safety</p>
          <p>Terms & Conditions</p>
          <p>Privacy Policy</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 RideX. All rights reserved.</p>
      </div>
    </footer>

   

    </>
  );
}

export default Home;
