import { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";

function FeedbackAdmin() {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/admin/feedbacks")
      .then(res => res.json())
      .then(data => setFeedbacks(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <AdminLayout>
      <h2>Feedback</h2>

      {feedbacks.map((f) => (
        <div className="feedback-card" key={f._id}>
          <h4>{f.name} — {f.rating}⭐</h4>
          <p>{f.message}</p>
        </div>
      ))}
    </AdminLayout>
  );
}

export default FeedbackAdmin;