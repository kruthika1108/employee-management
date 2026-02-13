import { Link, useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  return (
    <header className="header">
      <h2>Employee Management Dashboard</h2>

      <nav>
        <Link to="/">Login</Link> |
        <Link to="/register"> Register</Link> |
        <Link to="/users"> Users</Link>

        <button onClick={handleLogout}>Logout</button>
      </nav>
    </header>
  );
}

export default Header;
