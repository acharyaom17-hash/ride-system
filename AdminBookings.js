import { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";
import "./Admin.css";

function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [dateFilter, setDateFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [serviceFilter, setServiceFilter] = useState(""); // ✅ ADD THIS

  // FETCH DATA
  useEffect(() => {
    fetch("http://localhost:5000/api/admin/rides")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((r) => ({
          _id: r._id,
          user: "User",
          service: r.service || "Ride", // ✅ ADD SERVICE TYPE
          route: `${r.pickup} → ${r.drop}`,
          vehicle: r.vehicle,
          driver: r.driverName || "Not Assigned",
          datetime: `${r.rideDate}T${r.rideTime}`,
          price: r.price,
          status: r.status || "booked",
        }));

        setBookings(formatted);
        setFiltered(formatted);
      })
      .catch((err) => console.log(err));
  }, []);

  // FILTER - ✅ ADD serviceFilter HERE
  useEffect(() => {
    let data = bookings;

    if (dateFilter) {
      data = data.filter((b) =>
        b.datetime.startsWith(dateFilter)
      );
    }

    if (statusFilter) {
      data = data.filter((b) => b.status === statusFilter);
    }

    // ✅ ADD SERVICE FILTER
    if (serviceFilter) {
      data = data.filter((b) => b.service === serviceFilter);
    }

    setFiltered(data);
  }, [dateFilter, statusFilter, serviceFilter, bookings]); // ✅ ADD serviceFilter to dependencies

  // UPDATE STATUS
  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/rides/status/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: newStatus }),
        }
      );

      const data = await res.json();

      if (data.success) {
        setBookings((prev) =>
          prev.map((b) =>
            b._id === id ? { ...b, status: newStatus } : b
          )
        );

        setFiltered((prev) =>
          prev.map((b) =>
            b._id === id ? { ...b, status: newStatus } : b
          )
        );
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <AdminLayout>
      <div className="admin-content">
        <h2>All Bookings</h2>

        {/* FILTERS */}
        <div className="filters">
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Status</option>
            <option value="booked">Pending</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>

          {/* ✅ ADD SERVICE FILTER DROPDOWN */}
          <select
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value)}
          >
            <option value="">All Services</option>
            <option value="Ride">Ride</option>
            <option value="Luggage">Luggage</option>
            <option value="Move">Move</option>
          </select>
        </div>

        {/* TABLE */}
        <table className="admin-table premium-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Route</th>
              <th>Service</th>  {/* ✅ ADD THIS */}
              <th>Vehicle</th>
              <th>Driver</th>
              <th>Date & Time</th>
              <th>Price</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((b) => (
              <tr key={b._id}>
                <td>{b.user}</td>
                <td>{b.route}</td>
                <td>{b.service}</td>  {/* ✅ ADD THIS */}
                <td>{b.vehicle}</td>
                <td>{b.driver}</td>
                <td>{new Date(b.datetime).toLocaleString()}</td>
                <td>₹{b.price}</td>
                <td>
                  {b.status === "booked" ? (
                    <select
                      className={`status-badge ${b.status}`}
                      value={b.status}
                      onChange={(e) =>
                        handleStatusChange(b._id, e.target.value)
                      }
                    >
                      <option value="booked">Pending</option>
                      <option value="completed">Completed</option>
                    </select>
                  ) : (
                    <span className={`status-badge ${b.status}`}>
                      {b.status}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

export default Bookings;