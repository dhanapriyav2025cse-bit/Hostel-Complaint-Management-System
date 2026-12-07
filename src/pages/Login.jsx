
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import "../App.css";

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
  role: z.string().min(1, "Please select a role"),
});

const Login = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data) => {
    if (
      (data.username === "student" ||
        data.username === "warden") &&
      data.password === "1234"
    ) {
      localStorage.setItem("user", JSON.stringify(data));

      navigate("/dashboard");
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit(onSubmit)} className="login-form">
        <h1>Hostel Complaint Management System</h1>

        <label>Username</label>
        <input
          type="text"
          placeholder="Enter username"
          {...register("username")}
        />
        <p className="error">{errors.username?.message}</p>

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          {...register("password")}
        />
        <p className="error">{errors.password?.message}</p>

        <label>Select Role</label>
        <select {...register("role")}>
          <option value="">Select Role</option>
          <option value="student">Student</option>
          <option value="warden">Warden</option>
        </select>
        <p className="error">{errors.role?.message}</p>

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
