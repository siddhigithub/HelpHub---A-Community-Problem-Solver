import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { showToast } from "../utils/toast";

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const syncAuth = () => {
    const logged = localStorage.getItem("isLoggedIn") === "true";
    const name = localStorage.getItem("loggedUserName");
    const userRole = localStorage.getItem("role");

    setIsLoggedIn(logged);
    setUserName(name);
    setRole(userRole);

    // 🔥 Show popup only once after login
    if (logged && name && !localStorage.getItem("welcomeShown")) {
      showToast("Welcome, " + name + "!", "success");
      localStorage.setItem("welcomeShown", "true");
    }
  };

  useEffect(() => {
    syncAuth();

    window.addEventListener("storage", syncAuth);

    return () => {
      window.removeEventListener("storage", syncAuth);
    };
  }, []);

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("loggedUserName");
    localStorage.removeItem("loggedUserEmail");
    localStorage.removeItem("role");
    localStorage.removeItem("adminLoggedIn");
    localStorage.removeItem("welcomeShown");

    window.dispatchEvent(new Event("storage")); //  trigger navbar update(Forces Navbar to re-check auth state)
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">HelpHub</Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse text-center" id="navMenu">
          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            {role !== "admin" && (
              <li className="nav-item">
                <Link className="nav-link" to="/report">Report Issue</Link>
              </li>
            )}

            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                {role === "admin" ? "View Messages" : "Contact"}
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>

            {isLoggedIn && role === "admin" && (
              <li className="nav-item">
                <Link
                  className="nav-link btn btn-dark rounded-pill px-3 mx-2"
                  to="/admin"
                >
                  Admin Panel
                </Link> {/*  show admin panel if credentials are correct  */}
              </li>
            )}

            {isLoggedIn ? (
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle d-flex align-items-center"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  <div id="userIcon">
                    {userName?.charAt(0).toUpperCase()}
                  </div>
                </a>

                <ul className="dropdown-menu dropdown-menu-end shadow">
                  <li>
                    <h6 className="dropdown-header">
                      {userName}
                    </h6>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button
                      className="dropdown-item text-danger fw-semibold"
                      onClick={logout}
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              </li>
            ) : (
              <>
                <li className="nav-item">
                  <Link
                    className="nav-link btn btn-light rounded-pill px-3 mx-2"
                    to="/login"
                  >
                    Login
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    className="nav-link btn btn-warning rounded-pill px-3 mx-2 text-dark fw-semibold"
                    to="/signup"
                  >
                    Sign Up
                  </Link>
                </li>
              </>
            )}

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
