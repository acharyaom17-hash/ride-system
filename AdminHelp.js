import { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";

function AdminHelp() {
  const [helps, setHelps] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/admin/helps")
      .then(res => res.json())
      .then(data => setHelps(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <AdminLayout>
      <h2>Help Requests</h2>

      {helps.map((h) => (
        <div className="feedback-card" key={h._id}>
          <h4>{h.user}</h4>
          <p>{h.message}</p>
        </div>
      ))}
    </AdminLayout>
  );
}

export default AdminHelp;