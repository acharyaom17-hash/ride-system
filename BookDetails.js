import "./BookDetails.css";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { MapContainer, TileLayer, Polyline } from "react-leaflet";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

function BookDetails() {
  const now = new Date();
  const location = useLocation();
  const navigate = useNavigate();
const [roundTrip, setRoundTrip] = useState(false);
const [waitingTime, setWaitingTime] = useState(0); // in minutes
  const pickup = location.state?.pickup || "";
  const drop = location.state?.drop || "";
  const route = location.state?.route || [];
  const distance = location.state?.distance || 0;
const [errors, setErrors] = useState({});
  const isLoggedIn = localStorage.getItem("token") !== null;

  const [service, setService] = useState("Ride");
  const [vehicle, setVehicle] = useState("Bike");
  const [passengers, setPassengers] = useState(1);

  const [luggageSize, setLuggageSize] = useState("Small");
  const [luggageCount, setLuggageCount] = useState(1);
  const [luggageVehicle, setLuggageVehicle] = useState("Two-wheeler");

  const [houseSize, setHouseSize] = useState("1BHK");
  const [truckSize, setTruckSize] = useState("Mini");
  const [labour, setLabour] = useState(false);

  const [rideDate, setRideDate] = useState("");
  const [rideTime, setRideTime] = useState("");
  const [ampm, setAmpm] = useState("AM");

  const [personalNote, setPersonalNote] = useState("");
  const [accepted, setAccepted] = useState(false);

  /* PRICE CALCULATION */
  /* PRICE CALCULATION */
let price = 0;

// RIDE
if (service === "Ride") {
  if (vehicle === "Bike") price = distance * 8;
  if (vehicle === "Auto") price = distance * 12;
  if (vehicle === "Car") price = distance * 18;

  if (vehicle !== "Bike" && passengers > 1) {
    price += (passengers - 1) * 10;
  }

  // WAITING CHARGE (only for Ride)
  if (waitingTime === 30) price += 30;
  if (waitingTime === 60) price += 60;
  if (waitingTime === 120) price += 100;
}

// LUGGAGE
if (service === "Luggage") {
  price = distance * 10;

  if (luggageSize === "Medium") price += 60;
  if (luggageSize === "Large") price += 100;

  if (luggageVehicle === "Four-wheeler") price += 80;

  if (luggageCount >= 3) price += 50;
   if (waitingTime === 30) price += 30;
  if (waitingTime === 60) price += 60;
  if (waitingTime === 120) price += 100;
}

// MOVE
if (service === "Move") {
  price = distance * 15;  // Base with distance
  
  if (houseSize === "1BHK") price += 200;
  if (houseSize === "2BHK") price += 500;
  if (houseSize === "3BHK") price += 900;
  
  if (truckSize === "Mini") price += 0;
  if (truckSize === "Pickup") price += 400;
  if (truckSize === "Large Truck") price += 800;
  
  if (labour) price += 300;
   if (waitingTime === 30) price += 30;
  if (waitingTime === 60) price += 60;
  if (waitingTime === 120) price += 100;
  
  price = Math.max(500, price);
}

// 🔥 APPLY ROUND TRIP FOR ALL SERVICES 🔥
if (roundTrip) {
  price = price * 2;
}

// PERSONAL DEMAND (applies to all services)
if (personalNote.trim() !== "") {
  price += 50;
}

price = Math.max(40, price);

  const today = new Date().toISOString().split("T")[0];
  const validate = () => {
  let newErrors = {};

  if (!rideDate || !rideTime) {
    newErrors.datetime = true;
  }

  if (service === "Ride" && vehicle !== "Bike" && passengers < 1) {
    newErrors.passengers = true;
  }

  if (service === "Luggage" && luggageCount < 1) {
    newErrors.luggage = true;
  }

  if (roundTrip && waitingTime === 0) {
    newErrors.waiting = true;
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};

  const handleConfirm = () => {
  const isValid = validate();

  if (!isValid) return;
  if (!isLoggedIn) {
    alert("Please login first");
    navigate("/login");
    return;
  }

  const user = JSON.parse(localStorage.getItem("user")); // 🔥 ADD THIS

  if (!user || !user._id) {
    alert("User not found, login again");
    navigate("/login");
    return;
  }

  let finalTime = rideTime;
  if (rideTime) {
    let [hours, minutes] = rideTime.split(":");
    hours = parseInt(hours);

    if (ampm === "PM" && hours < 12) hours += 12;
    if (ampm === "AM" && hours === 12) hours = 0;

    finalTime = `${hours.toString().padStart(2, "0")}:${minutes}`;
  }

  fetch("http://localhost:5000/api/rides", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userId: user._id, // 🔥🔥🔥 MOST IMPORTANT

      pickup,
      drop,
      distance,
      rideDate,
      rideTime: finalTime,
      service,
      vehicle,
      passengers,
      luggageSize,
      luggageCount,
      luggageVehicle,
      houseSize,
      truckSize,
      labour,
      price,
      personalNote,
      roundTrip,
      waitingTime,
    }),
  })
    .then((res) => res.json())
    .then((ride) => {
      navigate("/payments", { state: ride });
    });
};
  return (
    <div className="details-page">
      <div className="details-grid">
        {/* MAP */}
        <div className="map-section">
          <MapContainer
            center={route.length ? route[0] : [22.2587, 71.1924]}
            zoom={13}
            className="map-full"
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            {route.length > 0 && (
              <Polyline
                positions={route}
                pathOptions={{ color: "blue", weight: 5 }}
              />
            )}
          </MapContainer>
        </div>

        {/* RIGHT PANEL */}
        <div className="details-panel">
          <h2>Confirm your booking</h2>

          <div className="trip-box">
            <p><strong>Pickup:</strong> {pickup}</p>
            <p><strong>Drop:</strong> {drop}</p>
            <p><strong>Distance:</strong> {distance.toFixed(1)} km</p>
          </div>

          {/* SERVICE */}
          <div className="option-group">
            {["Ride", "Luggage", "Move"].map((s) => (
              <button
                key={s}
                className={service === s ? "active" : ""}
                onClick={() => setService(s)}
              >
                {s}
              </button>
            ))}
          </div>

          {/* RIDE */}
          {service === "Ride" && (
            <>
              <div className="option-group">
                {["Bike", "Auto", "Car"].map((v) => (
                  <button
                    key={v}
                    className={vehicle === v ? "active" : ""}
                    onClick={() => setVehicle(v)}
                  >
                    {v}
                  </button>
                ))}
              </div>

              {vehicle !== "Bike" && (
                <div className="field">
                  <label>Passengers</label>
                  <input
                    type="number"
                    min="1"
                    max="6"
                    value={passengers}
                    onChange={(e) => setPassengers(e.target.value)}
                     className={errors.passengers ? "input-error" : ""}
                  />
                </div>
              )}
            </>
          )}

          {/* LUGGAGE */}
          {service === "Luggage" && (
            <>
              <div className="option-group">
                {["Two-wheeler", "Four-wheeler"].map((v) => (
                  <button
                    key={v}
                    className={luggageVehicle === v ? "active" : ""}
                    onClick={() => setLuggageVehicle(v)}
                    
                  >
                    {v}
                  </button>
                ))}
              </div>

              <div className="field">
                <label>Luggage Size</label>
                <select
                  value={luggageSize}
                  onChange={(e) => setLuggageSize(e.target.value)}
                   className={errors.luggage ? "input-error" : ""}
                >
                  <option>Small</option>
                  <option>Medium</option>
                  <option>Large</option>
                </select>
              </div>

              <div className="field">
                <label>Number of luggage</label>
                <input
                  type="number"
                  min="1"
                  value={luggageCount}
                  onChange={(e) => setLuggageCount(e.target.value)}
                    
                />
              </div>
            </>
          )}

          {/* MOVE */}
          {service === "Move" && (
            <>
              <div className="field">
                <label>House Size</label>
                <select
                  value={houseSize}
                  onChange={(e) => setHouseSize(e.target.value)}
                >
                  <option>1BHK</option>
                  <option>2BHK</option>
                  <option>3BHK</option>
                </select>
              </div>

              <div className="field">
                <label>Truck Size</label>
                <select
                  value={truckSize}
                  onChange={(e) => setTruckSize(e.target.value)}
                >
                  <option>Mini</option>
                  <option>Pickup</option>
                  <option>Large Truck</option>
                </select>
              </div>

              <div className="field">
                <label>
                  <input
                    type="checkbox"
                    checked={labour}
                    onChange={() => setLabour(!labour)}
                  />
                  Labour needed (+₹200)
                </label>
              </div>
            </>
          )}

          {/* ROUND TRIP */}
<div className="field">
  <label>
    <input
      type="checkbox"
      checked={roundTrip}
      onChange={() => setRoundTrip(!roundTrip)}
    />
    Round Trip (Go & Return)
  </label>
</div>

{/* WAITING TIME */}
{roundTrip && (
  <div className="field">
    <label>Waiting Time</label>
    <select
      value={waitingTime}
      onChange={(e) => setWaitingTime(parseInt(e.target.value))}
        className={errors.waiting ? "input-error" : ""}
    >
      <option value={0}>Select</option>
      <option value={30}>30 Minutes</option>
      <option value={60}>1 Hour</option>
      <option value={120}>2 Hours</option>
    </select>
  </div>
)}
<div className="field">
  <label>Pickup date & time</label>

  <DatePicker
    selected={
      rideDate && rideTime 
        ? new Date(`${rideDate}T${rideTime}:00`)
        : null
    }
    onChange={(date) => {
      if (!date) return;

      // Store the FULL date-time object in a single state variable
      // Or extract both properly
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      const selectedDate = `${year}-${month}-${day}`;
      
      const hours = date.getHours();
      const minutes = String(date.getMinutes()).padStart(2, "0");
      const selectedTime = `${String(hours).padStart(2, "0")}:${minutes}`;
      
      const ampmValue = hours >= 12 ? "PM" : "AM";
      
      setRideDate(selectedDate);
      setRideTime(selectedTime);
      setAmpm(ampmValue);
      
      // Debug: Check what time was selected
      console.log("Selected time:", selectedTime, ampmValue);
    }}
    showTimeSelect
    timeIntervals={5}
    dateFormat="MMMM d, yyyy h:mm aa"
    minDate={new Date()}
    placeholderText="Select date & time"
  />
</div>

          {/* PERSONAL NOTE */}
          <div className="field">
            <label>Special request</label>
            <input
              type="text"
              value={personalNote}
              onChange={(e) => setPersonalNote(e.target.value)}
            />
          </div>

          {/* PRICE */}
          <div className="price-box">
            <span>Total</span>
            <strong>₹{price.toFixed(0)}</strong>
          </div>
{Object.keys(errors).length > 0 && (
  <p className="error-text">⚠️ First fill required data</p>
)}
          <button className="confirm-btn" onClick={handleConfirm}>
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookDetails;
