import { NavLink, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="top-navbar">
      <div
        className="brand"
        onClick={() => navigate("/dashboard")}
      >
        <span className="brand-icon">H</span>
        <h2>HostelCare</h2>
      </div>

      <div className="nav-links">
        <NavLink to="/dashboard">Dashboard</NavLink>

        {user.role === "student" && (
          <NavLink to="/submit-complaint">
            Submit Complaint
          </NavLink>
        )}

        <NavLink to="/complaints">Complaints</NavLink>
      </div>

      <div className="nav-user">
        <span className="user-name">
          {user.username}
        </span>

        <span className="user-role">
          {user.role}
        </span>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;