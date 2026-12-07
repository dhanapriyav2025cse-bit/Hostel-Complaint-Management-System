
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const ComplaintList = () => {
  const [complaints, setComplaints] = useState([]);
  const [filter, setFilter] = useState("All");

  const navigate = useNavigate();

  useEffect(() => {
    const savedComplaints = JSON.parse(
      localStorage.getItem("complaints") || "[]"
    );

    setComplaints(savedComplaints);
  }, []);

  const filteredComplaints =
    filter === "All"
      ? complaints
      : complaints.filter(
          (item) => item.status === filter
        );

  return (
    <div className="dashboard">
      <h1>Complaint List</h1>

      <label>Filter by Status:</label>

      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Resolved">Resolved</option>
      </select>

      {filteredComplaints.length === 0 ? (
        <p>No complaints found</p>
      ) : (
        filteredComplaints.map((item) => (
          <div className="card" key={item.id}>
            <h3>{item.title}</h3>

            <p>Category: {item.category}</p>

            <p>Room: {item.room}</p>

            <p>Status: {item.status}</p>

            <button
              onClick={() =>
                navigate(`/complaints/${item.id}`)
              }
            >
              View Details
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default ComplaintList;
