// src/components/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navbarClass =
    theme === "dark"
      ? "navbar navbar-expand-lg navbar-dark bg-dark shadow-sm"
      : "navbar navbar-expand-lg navbar-light bg-white shadow-sm";

  return (
    <nav className={navbarClass}>
      <div className="container">
        {/* Brand */}
        <Link className="navbar-brand" to={user ? "/" : "/home"}>
          Dev Directory
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {/* Always visible */}
            <li className="nav-item">
              <Link to="/home" className="nav-link">
                About App
              </Link>
            </li>

            {/* Only logged-in user sees protected nav */}
            {user && (
              <>
                <li className="nav-item">
                  <Link to="/" className="nav-link">
                    Developers
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/developers/new" className="nav-link">
                    Add Developer
                  </Link>
                </li>
              </>
            )}
          </ul>

          <div className="d-flex align-items-center gap-2">
            {/* Theme toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className="btn btn-sm btn-outline-secondary me-2"
              title="Toggle light/dark mode"
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>

            {!user ? (
              <>
                <Link to="/login" className="btn btn-outline-primary btn-sm">
                  Login
                </Link>
                <Link to="/signup" className="btn btn-primary btn-sm">
                  Signup
                </Link>
              </>
            ) : (
              <>
                <span className="small me-1">{user.name}</span>
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
