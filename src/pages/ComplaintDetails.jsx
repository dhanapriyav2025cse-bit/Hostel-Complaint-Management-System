
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const ComplaintDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [complaint, setComplaint] = useState(null);
  const [role, setRole] = useState("");

  useEffect(() => {
    const savedComplaints = JSON.parse(
      localStorage.getItem("complaints") || "[]"
    );

    const foundComplaint = savedComplaints.find(
      (item) => item.id === id
    );

    setComplaint(foundComplaint);

    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    setRole(user.role);
  }, [id]);

  const updateStatus = (newStatus) => {
    const savedComplaints = JSON.parse(
      localStorage.getItem("complaints") || "[]"
    );

    const updatedComplaints = savedComplaints.map(
      (item) =>
        item.id === id
          ? { ...item, status: newStatus }
          : item
    );

    localStorage.setItem(
      "complaints",
      JSON.stringify(updatedComplaints)
    );

    const updatedComplaint = updatedComplaints.find(
      (item) => item.id === id
    );

    setComplaint(updatedComplaint);
  };

  if (!complaint) {
    return <h2>Complaint not found</h2>;
  }

  return (
    <div className="dashboard">
      <h1>Complaint Details</h1>

      <div className="card">
        <h3>{complaint.title}</h3>

        <p>Complaint ID: {complaint.id}</p>

        <p>Category: {complaint.category}</p>

        <p>Room Number: {complaint.room}</p>

        <p>Description: {complaint.description}</p>

        <p>Status: {complaint.status}</p>

        {role === "warden" && (
          <div>
            <label>Update Status:</label>

            <select
              value={complaint.status}
              onChange={(e) => updateStatus(e.target.value)}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
        )}

        <button onClick={() => navigate("/complaints")}>
          Back to Complaint List
        </button>
      </div>
    </div>
  );
};

export default ComplaintDetails;
