import "./Payments.css";
import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

function Payments() {
  const location = useLocation();
  const navigate = useNavigate();
  const ride = location.state;

  const [method, setMethod] = useState("UPI");
  const [upi, setUpi] = useState("");
  const [showScanner, setShowScanner] = useState(false);
  const [success, setSuccess] = useState(false);

  const [card, setCard] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
  });

  const [loading, setLoading] = useState(false);

  // 🔥 QR SCANNER
  useEffect(() => {
    if (showScanner) {
      const scanner = new Html5QrcodeScanner(
        "reader",
        { fps: 10, qrbox: 250 },
        false
      );

      scanner.render(
        (decodedText) => {
          setUpi(decodedText);
          scanner.clear();
          setShowScanner(false);
        },
        () => {}
      );
    }
  }, [showScanner]);

  if (!ride) return <h2>No payment selected</h2>;

 const handlePayment = async () => {
  if (method === "UPI" && !upi.includes("@")) {
    alert("Enter valid UPI");
    return;
  }

  if (method === "Card") {
    if (card.number.replace(/\s/g, "").length !== 16) {
      alert("Invalid card");
      return;
    }
  }

  setLoading(true);

  setTimeout(async () => {
    try {
      await fetch(`http://localhost:5000/api/rides/pay/${ride._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          paymentStatus: method === "Cash" ? "unpaid" : "paid",
          paymentMethod: method   // 🔥 ADD THIS LINE
        }),
      });

      setSuccess(true);

      setTimeout(() => {
        navigate("/my-bookings");
      }, 2000);

    } catch (err) {
      console.log(err);
    }
  }, 1500);
};
if (success) {
  return (
    <div className="success-screen">
      <div className="success-box">
        <div className="checkmark">✔</div>
        <h2>Payment Successful</h2>
        <p>Your ride is confirmed 🚗</p>
      </div>
    </div>
  );
}
  return (
   <div className="payment-page">
  <div className="payment-container">

    {/* LEFT SIDE */}
    <div className="payment-left">
      <div className="summary-card">
        <h3>{ride.pickup} → {ride.drop}</h3>
        <p>{ride.distance} km • {ride.vehicle}</p>
        <div className="big-price">₹{ride.price}</div>
      </div>
    </div>

    {/* RIGHT SIDE */}
    <div className="payment-right">

      {/* METHOD SELECT */}
      <div className="method-row">
        <button
          className={method === "UPI" ? "active" : ""}
          onClick={() => setMethod("UPI")}
        >
          UPI
        </button>

        <button
          className={method === "Card" ? "active" : ""}
          onClick={() => setMethod("Card")}
        >
          Card
        </button>

        <button
          className={method === "Cash" ? "active" : ""}
          onClick={() => setMethod("Cash")}
        >
          Cash
        </button>
      </div>

      {/* UPI UI */}
      {method === "UPI" && (
        
        <div className="upi-box">
          <div className="upi-logos">
  <img src="https://img.icons8.com/color/48/google-pay.png" />
  <img src="https://img.icons8.com/color/48/phone-pe.png" />
  <img src="https://img.icons8.com/color/48/paytm.png" />
</div>
          <button
            className="scan-btn"
            onClick={() => setShowScanner(!showScanner)}
          >
            📷 Scan QR Code
          </button>

          {showScanner && <div id="reader"></div>}

          <div className="divider">OR</div>

          <input
            className="pay-input"
            placeholder="Enter UPI ID"
            value={upi}
            onChange={(e) => setUpi(e.target.value)}
          />
        </div>
      )}

      {/* CARD UI */}
     {method === "Card" && (
  <div className="card-box">
    <div className="card-logos">
  <img src="https://img.icons8.com/color/48/visa.png" />
  <img src="https://img.icons8.com/color/48/mastercard.png" />
</div>

    {/* CARD PREVIEW */}
    <div className="card-preview">
      <div className="card-number">
        {card.number || "**** **** **** ****"}
      </div>
      <div className="card-name">
        {card.name || "CARD HOLDER"}
      </div>
      <div className="card-expiry">
        {card.expiry || "MM/YY"}
      </div>
    </div>

    {/* CARD FORM */}
    <div className="card-form">

      <input
        type="text"
        placeholder="Card Number"
        value={card.number}
        onChange={(e) => {
          let v = e.target.value.replace(/\D/g, "").slice(0, 16);
          v = v.replace(/(.{4})/g, "$1 ").trim();
          setCard({ ...card, number: v });
        }}
      />

      <input
        type="text"
        placeholder="Card Holder Name"
        value={card.name}
        onChange={(e) =>
          setCard({ ...card, name: e.target.value })
        }
      />

      <div className="row">
        <input
          type="text"
          placeholder="MM/YY"
          value={card.expiry}
          onChange={(e) => {
            let v = e.target.value.replace(/\D/g, "").slice(0, 4);
            if (v.length >= 3) {
              v = v.slice(0, 2) + "/" + v.slice(2);
            }
            setCard({ ...card, expiry: v });
          }}
        />

        <input
          type="password"
          placeholder="CVV"
          value={card.cvv}
          onChange={(e) => {
            let v = e.target.value.replace(/\D/g, "").slice(0, 3);
            setCard({ ...card, cvv: v });
          }}
        />
      </div>
    </div>

  </div>
)}

      <button
  className="confirm-btn"
  onClick={() => {
    setShowScanner(false); // close scanner if open
    handlePayment();
  }}
  disabled={loading}
>
  {loading ? "Processing..." : `Pay ₹${ride.price}`}
</button>

    </div>
  </div>
</div>
  );
}

export default Payments;