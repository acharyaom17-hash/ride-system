import "./MyBookings.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function MyBookings() {
  const [rides, setRides] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user || !user._id) {
      window.location.href = "/login";
      return;
    }

    fetch(`http://localhost:5000/api/rides/my?userId=${user._id}`)
      .then((res) => res.json())
      .then((data) => {
        // ✅ SORT latest first (SAFE)
        const sorted = data.sort((a, b) => {
          const d1 = new Date(`${a.rideDate}T${a.rideTime}`);
          const d2 = new Date(`${b.rideDate}T${b.rideTime}`);
          return d2 - d1;
        });

        setRides(sorted);
      })
      .catch((err) => console.error(err));
  }, []);

  // ✅ CANCEL FUNCTION
  const handleCancel = async (ride) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this ride?"
    );
    if (!confirmCancel) return;

    try {
      const res = await fetch(
        `http://localhost:5000/api/rides/cancel/${ride._id}`,
        { method: "PUT" }
      );

      const data = await res.json();

      if (data.success) {
        alert(
          ride.paymentStatus === "paid"
            ? "Ride cancelled. Refund in 2-5 days."
            : "Ride cancelled successfully"
        );

        // ✅ UPDATE UI instantly
        setRides((prev) =>
          prev.map((r) =>
            r._id === ride._id ? { ...r, status: "cancelled" } : r
          )
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bookings-page">
      <h2>My Bookings</h2>

      <div className="bookings-grid">
        {rides.length === 0 && (
          <p style={{ textAlign: "center" }}>No bookings found</p>
        )}

        {rides.map((ride) => {
          // ✅ TIME CHECK (cancel rule)
          const rideTime = new Date(`${ride.rideDate}T${ride.rideTime}`);
          const now = new Date();
          const canCancel = now < rideTime;

          return (
            <div className="booking-card" key={ride._id}>
              <h3 className="route">
                {ride.pickup} → {ride.drop}
              </h3>

              <p className="driver">
                Driver: {ride.driverName} • {ride.carName} • {ride.plateNo}
              </p>

              <div className="booking-details">
                <p>{ride.distance} km • {ride.vehicle}</p>
                <p>{ride.rideDate} • {ride.rideTime}</p>
              </div>

              <p className="price">₹{ride.price}</p>

              {/* ✅ PAYMENT TEXT FIX */}
          <p className="method">
  {ride.paymentStatus === "paid" ? (
    ride.paymentMethod === "Cash"
      ? "Cash on Ride"
      : `Paid via ${ride.paymentMethod}`
  ) : (
    "Cash on Ride"
  )}
</p>
              {/* ✅ STATUS */}
              <span
                className={
                  ride.status === "cancelled"
                    ? "status cancelled"
                    : ride.paymentStatus === "paid"
                    ? "status paid"
                    : "status unpaid"
                }
              >
                {ride.status === "cancelled"
                  ? "Cancelled"
                  : ride.paymentStatus === "paid"
                  ? "Paid"
                  : "Unpaid"}
              </span>

              {/* ✅ PAY BUTTON FIX */}
              {ride.paymentStatus !== "paid" &&
                ride.status !== "cancelled" && (
                  <button
                    className="pay-btn"
                    onClick={() =>
                      navigate("/payments", { state: ride })
                    }
                  >
                    Pay Now
                  </button>
                )}

              {/* ✅ CANCEL BUTTON WITH RULE */}
              {ride.status !== "cancelled" &&
                ride.status !== "completed" &&
                canCancel && (
                  <button
                    className="cancel-btn"
                    onClick={() => handleCancel(ride)}
                  >
                    Cancel Ride
                  </button>
                )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default MyBookings;