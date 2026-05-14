import AdminLayout from "./AdminLayout";
import { useState } from "react";

const initialVehicles = [
  // 🛵 TWO WHEELERS
  { type: "Two-wheeler", name: "Honda Activa", plate: "GJ05AB1234", status: "Not In Use" },
  { type: "Two-wheeler", name: "Bajaj Pulsar", plate: "GJ05CD5678", status: "In Use" },
  { type: "Two-wheeler", name: "TVS Jupiter", plate: "GJ05EF9012", status: "Not In Use" },
  { type: "Two-wheeler", name: "Hero Splendor", plate: "GJ05HS4455", status: "In Use" },
  { type: "Two-wheeler", name: "Suzuki Access", plate: "GJ05SA7788", status: "Not In Use" },

  // 🚗 CARS
  { type: "Car", name: "Maruti Swift", plate: "GJ01AA1111", status: "In Use" },
  { type: "Car", name: "Hyundai i20", plate: "GJ01BB2222", status: "Not In Use" },
  { type: "Car", name: "WagonR", plate: "GJ01CC3333", status: "In Use" },
  { type: "Car", name: "Toyota Etios", plate: "GJ01TE4444", status: "Not In Use" },
  { type: "Car", name: "Honda Amaze", plate: "GJ01HA5555", status: "In Use" },

  // 🚐 7 SEATER / SUV
  { type: "7-Seater", name: "Innova", plate: "GJ02IN1111", status: "In Use" },
  { type: "7-Seater", name: "Ertiga", plate: "GJ02ER2222", status: "Not In Use" },

  // 🛺 AUTO / RICKSHAW
  { type: "Auto", name: "Auto Rickshaw", plate: "GJ03AR3333", status: "In Use" },
  { type: "Auto", name: "Electric Rickshaw", plate: "GJ03ER4444", status: "Not In Use" },

  // 🚚 TRUCKS
  { type: "Truck", name: "Mini Truck", plate: "GJ04MT5555", status: "In Use" },
  { type: "Truck", name: "Pickup Truck", plate: "GJ04PT6666", status: "Not In Use" },
  { type: "Truck", name: "Large Truck", plate: "GJ04LT7777", status: "In Use" }
];

function Vehicles() {
  const [vehicles, setVehicles] = useState(initialVehicles);

  // 🔥 CHANGE STATUS
  const handleStatusChange = (index, newStatus) => {
    const updated = [...vehicles];
    updated[index].status = newStatus;
    setVehicles(updated);
  };

  return (
    <AdminLayout>
      <div className="admin-content">
        <h2>Vehicles</h2>

        <table className="admin-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Name</th>
              <th>Plate</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {vehicles.map((v, i) => (
              <tr key={i} className="row-hover">
                <td>{v.type}</td>
                <td>{v.name}</td>
                <td>{v.plate}</td>

                {/* 🔥 STATUS SELECT */}
                <td>
                  <select
                    value={v.status}
                    onChange={(e) =>
                      handleStatusChange(i, e.target.value)
                    }
                    className={
                      v.status === "In Use"
                        ? "status-red"
                        : "status-green"
                    }
                  >
                    <option value="In Use">In Use</option>
                    <option value="Not In Use">Not In Use</option>
                  </select>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

export default Vehicles;