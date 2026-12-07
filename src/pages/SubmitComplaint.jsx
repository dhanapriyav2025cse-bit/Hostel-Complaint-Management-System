
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import "../App.css";

const complaintSchema = z.object({
  title: z.string().min(3, "Minimum 3 characters required"),
  category: z.string().min(1, "Please select a category"),
  room: z.string().min(1, "Room number is required"),
  description: z.string().min(10, "Minimum 10 characters required"),
});

const SubmitComplaint = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(complaintSchema),
  });

  const onSubmit = (data) => {
    const savedComplaints = JSON.parse(
      localStorage.getItem("complaints") || "[]"
    );

    const newComplaint = {
      id: Date.now().toString(),
      ...data,
      status: "Pending",
    };

    const updatedComplaints = [
      ...savedComplaints,
      newComplaint,
    ];

    localStorage.setItem(
      "complaints",
      JSON.stringify(updatedComplaints)
    );

    alert("Complaint submitted successfully!");

    navigate("/complaints");
  };

  return (
    <div className="complaint-container">
      <form
        className="complaint-form"
        onSubmit={handleSubmit(onSubmit)}
      >
        <h1>Submit Complaint</h1>

        <label>Complaint Title</label>
        <input
          type="text"
          placeholder="Enter complaint title"
          {...register("title")}
        />
        <p className="error">{errors.title?.message}</p>

        <label>Category</label>
        <select {...register("category")}>
          <option value="">Select Category</option>
          <option value="Electrical">Electrical</option>
          <option value="Plumbing">Plumbing</option>
          <option value="Cleaning">Cleaning</option>
          <option value="Wi-Fi">Wi-Fi</option>
          <option value="Other">Other</option>
        </select>
        <p className="error">{errors.category?.message}</p>

        <label>Room Number</label>
        <input
          type="text"
          placeholder="Enter room number"
          {...register("room")}
        />
        <p className="error">{errors.room?.message}</p>

        <label>Description</label>
        <textarea
          placeholder="Describe your complaint"
          {...register("description")}
        />
        <p className="error">{errors.description?.message}</p>

        <button type="submit">Submit Complaint</button>
      </form>
    </div>
  );
};

export default SubmitComplaint;
