import "./Dashboard.css";
import { useEffect, useState } from "react";

function UserDashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");

      try {
        const res = await fetch("http://localhost:5000/api/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();

        if (res.ok) {
          setUser(data);

          // ✅ navbar fix
          localStorage.setItem("username", data.firstName);
          localStorage.setItem("role", data.role);
        }
      } catch (err) {
        console.log(err);
      }
    };

    fetchUser();
  }, []);

  if (!user) return <h2 className="loading">Loading...</h2>;

  return (
    <div className="dashboard-wrapper">

      {/* PROFILE CARD */}
      <div className="profile-box">
        <div className="avatar">
          {user.firstName?.charAt(0).toLowerCase()}
        </div>

        <div className="profile-info">
          <h2>{user.firstName} {user.lastName}</h2>
          <span>{user.role}</span>
        </div>
      </div>

      {/* INFO CARDS */}
      <div className="info-row">
        <div className="info-card">
          <p>Email</p>
          <h3>{user.email}</h3>
        </div>

        <div className="info-card">
          <p>Phone</p>
          <h3>{user.phone}</h3>
        </div>

        <div className="info-card">
          <p>Account Type</p>
          <h3>{user.role}</h3>
        </div>
      </div>

      {/* BUTTONS */}
      <div className="btn-row">
        <button onClick={() => window.location.href="/my-bookings"}>
          My Bookings
        </button>

        <button onClick={() => window.location.href="/book"}>
          Book a Ride
        </button>

        <button
          className="logout-btn"
          onClick={() => {
            localStorage.clear();
            window.location.href = "/login";
          }}
        >
          Logout
        </button>
      </div>

    </div>
  );
}

export default UserDashboard;