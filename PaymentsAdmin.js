import { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";

function Payments() {
  const [payments, setPayments] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [methodFilter, setMethodFilter] = useState("");

  // 🔥 FETCH DATA
  useEffect(() => {
    fetch("http://localhost:5000/api/admin/rides")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((r) => {
          let method = "CASH";

          if (r.paymentMethod?.toLowerCase() === "upi") method = "UPI";
          else if (r.paymentMethod?.toLowerCase() === "card") method = "CARD";

          return {
            _id: r._id,
            user: "User",
            route: `${r.pickup} → ${r.drop}`,
            amount: Math.round(r.price),
            method,
            status: r.paymentStatus === "paid" ? "Paid" : "Unpaid",
          };
        });

        setPayments(formatted);
        setFiltered(formatted);
      })
      .catch((err) => console.log(err));
  }, []);

  // 🔥 FILTER
  useEffect(() => {
    let data = payments;

    if (methodFilter) {
      data = data.filter((p) => p.method === methodFilter);
    }

    setFiltered(data);
  }, [methodFilter, payments]);

  // 🔥 UPDATE PAYMENT
  const handlePaymentChange = async (id, newStatus) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/rides/pay/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            paymentStatus: newStatus.toLowerCase(),
          }),
        }
      );

      const data = await res.json();

      if (data.success) {
        setPayments((prev) =>
          prev.map((p) =>
            p._id === id ? { ...p, status: newStatus } : p
          )
        );

        setFiltered((prev) =>
          prev.map((p) =>
            p._id === id ? { ...p, status: newStatus } : p
          )
        );
      }
    } catch (err) {
      console.log(err);
    }
  };

  // 💰 TOTAL
  const totalRevenue = filtered.reduce((sum, p) => {
    return p.status === "Paid" ? sum + p.amount : sum;
  }, 0);

  return (
    <AdminLayout>
      <div className="admin-content">
        <h2>Payments</h2>

        {/* FILTER */}
        <div className="filters">
          <select
            value={methodFilter}
            onChange={(e) => setMethodFilter(e.target.value)}
          >
            <option value="">All Methods</option>
            <option value="UPI">UPI</option>
            <option value="CARD">Card</option>
            <option value="CASH">Cash</option>
          </select>
        </div>

        <h3>Total Revenue: ₹{totalRevenue}</h3>

        <table className="admin-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Route</th>
              <th>Amount</th>
              <th>Method</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((p) => (
              <tr key={p._id}>
                <td>{p.user}</td>
                <td>{p.route}</td>
                <td>₹{p.amount}</td>
                <td>{p.method}</td>

                {/* ✅ DROPDOWN */}
               <td>
  {p.method === "CASH" ? (
    
    
    <select
  className={`status-badge ${p.status.toLowerCase()}`}
  value={p.status}
  onChange={(e) =>
    handlePaymentChange(p._id, e.target.value)
  }
>
      
      <option value="Paid">Paid</option>
      <option value="Unpaid">Unpaid</option>
    </select>
  ) : (
    <span className="status-badge paid">
  Paid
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

export default Payments;