import { useState } from "react";
import AdminLayout from "./AdminLayout";

function Pricing() {
  const [success, setSuccess] = useState(false);

  const [price, setPrice] = useState({
    bike: 8,
    auto: 12,
    car: 18
  });

  return (
    <AdminLayout>
      <h2>Pricing</h2>

      <div className="pricing-box">
        <label>Bike per km</label>
        <input
          value={price.bike}
          onChange={(e) =>
            setPrice({ ...price, bike: e.target.value })
          }
        />

        <label>Auto per km</label>
        <input
          value={price.auto}
          onChange={(e) =>
            setPrice({ ...price, auto: e.target.value })
          }
        />

        <label>Car per km</label>
        <input
          value={price.car}
          onChange={(e) =>
            setPrice({ ...price, car: e.target.value })
          }
        />

      <button
  className="primary-btn"
  onClick={async () => {
    try {
      await fetch("http://localhost:5000/api/admin/pricing", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(price),
      });

      alert("Pricing Updated ✅");
    } catch (err) {
      console.log(err);
      alert("Error saving pricing ❌");
    }
  }}
>
  Update Fare
</button>
{success && (
  <p style={{ color: "#4dff88", marginTop: "10px" }}>
    Pricing updated successfully
  </p>
)}


      </div>
    </AdminLayout>
  );
}

export default Pricing;
