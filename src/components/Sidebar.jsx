import { Link, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  return (
    <div className="sidebar">
      <h2>Admin Panel</h2>

      <Link to="/users">Dashboard</Link>
      <Link to="/register">Register</Link>

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Sidebar;
