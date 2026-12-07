import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    const savedComplaints = JSON.parse(
      localStorage.getItem("complaints") || "[]"
    );

    setComplaints(savedComplaints);
  }, []);

  const total = complaints.length;

  const pending = complaints.filter(
    (item) => item.status === "Pending"
  ).length;

  const inProgress = complaints.filter(
    (item) => item.status === "In Progress"
  ).length;

  const resolved = complaints.filter(
    (item) => item.status === "Resolved"
  ).length;

  return (
    <div className="dashboard">
      <h1>Hostel Complaint Dashboard</h1>

      <div className="dashboard-cards">
        <div className="card">
          <h3>Total Complaints</h3>
          <h2>{total}</h2>
        </div>

        <div className="card">
          <h3>Pending</h3>
          <h2>{pending}</h2>
        </div>

        <div className="card">
          <h3>In Progress</h3>
          <h2>{inProgress}</h2>
        </div>

        <div className="card">
          <h3>Resolved</h3>
          <h2>{resolved}</h2>
        </div>
      </div>

      <button onClick={() => navigate("/submit-complaint")}>
        Submit Complaint
      </button>

      <button onClick={() => navigate("/complaints")}>
        View Complaints
      </button>
    </div>
  );
};

export default Dashboard;