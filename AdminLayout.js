import { Link, useLocation } from "react-router-dom";
import "./AdminLayout.css";

function AdminLayout({ children }) {
  const location = useLocation();

  return (
    <div className="admin-container">
      <div className="admin-sidebar">
        <h2 className="logo">🚖 RideX</h2>

        <Link className={location.pathname === "/admin-dashboard" ? "active" : ""} to="/admin-dashboard">📊 Admin Dashboard</Link>
        <Link className={location.pathname === "/admin-users" ? "active" : ""} to="/admin-users">👤 Users</Link>
        <Link className={location.pathname === "/admin-bookings" ? "active" : ""} to="/admin-bookings">📅 Bookings</Link>
        <Link className={location.pathname === "/admin-vehicles" ? "active" : ""} to="/admin-vehicles">🚗 Vehicles</Link>
        <Link className={location.pathname === "/admin-drivers" ? "active" : ""} to="/admin-drivers">🧑‍✈️ Drivers</Link>
        <Link className={location.pathname === "/admin-pricing" ? "active" : ""} to="/admin-pricing">💰 Pricing</Link>
        <Link className={location.pathname === "/admin-payments" ? "active" : ""} to="/admin-payments">💳 Payments</Link>
        <Link className={location.pathname === "/admin-feedback" ? "active" : ""} to="/admin-feedback">⭐ Feedback</Link>
                <Link className={location.pathname === "/admin-help" ? "active" : ""} to="/admin-help">❓ Help</Link>
      </div>

      <div className="admin-content">
        {children}
      </div>
    </div>
  );
}

export default AdminLayout;