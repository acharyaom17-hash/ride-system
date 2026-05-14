import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";
import AdminLayout from "./AdminLayout";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [stats, setStats] = useState({
    users: 0,
    rides: 0,
    today: 0,
    revenue: 0
  });

  const [revenueChart, setRevenueChart] = useState([]);

  useEffect(() => {
    // 🔥 FETCH USERS
    fetch("http://localhost:5000/api/admin/users")
      .then(res => res.json())
      .then(users => {
        setStats(prev => ({
          ...prev,
          users: users.length
        }));
      });

    // 🔥 FETCH RIDES
    fetch("http://localhost:5000/api/admin/rides")
      .then(res => res.json())
      .then(rides => {

        // TOTAL RIDES
        const totalRides = rides.length;

        // TODAY RIDES
        const today = new Date().toISOString().split("T")[0];
        const todayRides = rides.filter(r => r.rideDate === today).length;

        // TOTAL REVENUE (ONLY PAID)
        const revenue = rides.reduce((sum, r) => {
          return r.paymentStatus === "paid" ? sum + r.price : sum;
        }, 0);

        // 🔥 GROUP BY DATE FOR CHART
        const chartMap = {};

        rides.forEach(r => {
          if (r.paymentStatus === "paid") {
            const date = r.rideDate;

            if (!chartMap[date]) chartMap[date] = 0;
            chartMap[date] += r.price;
          }
        });

        const chartData = Object.keys(chartMap).map(date => ({
          date,
          total: Math.round(chartMap[date])
        }));

        setRevenueChart(chartData);

        setStats(prev => ({
          ...prev,
          rides: totalRides,
          today: todayRides,
          revenue: Math.round(revenue)
        }));
      })
      .catch(err => console.log(err));

  }, []);

  return (
    <AdminLayout>
      <div className="admin-dashboard">
        <h1 className="admin-title">Dashboard Overview</h1>

        {/* 🔥 STAT CARDS */}
        <div className="stats-grid">
          <StatBox value={stats.users} label="Total Users" color="blue" />
          <StatBox value={stats.rides} label="Total Rides" color="purple" />
          <StatBox value={stats.today} label="Today’s Rides" color="orange" />
          <StatBox value={`₹${stats.revenue}`} label="Revenue" color="green" />
        </div>

        {/* 🔥 CHART */}
        <div className="chart-card">
          <h2>Revenue Overview</h2>

          {revenueChart.length === 0 ? (
            <p style={{ color: "#aaa" }}>No payment data yet</p>
          ) : (
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={revenueChart}>
                <CartesianGrid stroke="#222" />
                <XAxis dataKey="date" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="total"
                  stroke="#00ffae"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}

function StatBox({ value, label, color }) {
  return (
    <div className={`stat-card ${color}`}>
      <h3>{value}</h3>
      <p>{label}</p>
    </div>
  );
}

export default AdminDashboard;