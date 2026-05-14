import { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";
import "./Admin.css";

function Users() {
  const [users, setUsers] = useState([]);

  // 🔥 FETCH USERS FROM BACKEND
  useEffect(() => {
    fetch("http://localhost:5000/api/admin/users")
      .then((res) => res.json())
      .then((data) => {
        console.log("Users:", data); // debug
        setUsers(data);
      })
      .catch((err) => console.log(err));
  }, []);

  // 🔥 DELETE USER
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/admin/users/${id}`, {
        method: "DELETE",
      });

      // remove from UI
      setUsers(users.filter((u) => u._id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  const handleUpdate = () => {
    alert("Update feature coming soon");
  };

  return (
    <AdminLayout>
      <div className="admin-content">
        <h2>Users</h2>

        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Password</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                {/* ✅ FIXED NAME */}
                <td>{u.firstName} {u.lastName}</td>

                <td>{u.email}</td>

                {/* 🔒 SECURITY FIX */}
                <td>••••••••</td>

                <td>{u.phone}</td>

                <td>
                  <div className="action-buttons">
                    <button
                      className="update-btn"
                      onClick={() => handleUpdate(u._id)}
                    >
                      Update
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(u._id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

export default Users;