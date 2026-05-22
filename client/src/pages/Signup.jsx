import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { showToast } from "../utils/toast";

function Signup() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, password, confirmPassword } = form;

    if (
      !name.trim() ||
      !email.trim() ||
      !password.trim() ||
      !confirmPassword.trim()
    ) {
      showToast("All fields are required", "danger");
      return;
  }     {/*Instead of using multiple useState calls we use one state object, easier in state management*/ }

    if (password !== confirmPassword) {
      showToast("Passwords do not match!", "danger");
      return;
    }

    let passwordPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/;  {/*regex atleast 1 special, uppercase, no. and 6 minimum character*/ }

    if (!passwordPattern.test(password)) {
      showToast("Password must contain: 1 uppercase, 1 number, 1 symbol, min 6 chars.", "warning");
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];  {/*Retrieve stored users, If no users exist default to empty array.*/ }

    if (users.some(user => user.email === email)) {   {/*.some() checks if any user already has the same email.*/ }
      showToast("Email already registered!", "danger");
      return;
    }

    let user = {
      name: name.trim(),
      email: email.trim(),
      password: password
    };

    users.push(user);

    localStorage.setItem("users", JSON.stringify(users)); 
    //stringify: localstroage only store string so convert object/array to string before saving

    showToast("Signup successful! Please login now.", "success");
    navigate("/login");
  };

  return (
    <>
      {/* Navbar */}
      
        <div className="container">
        
          <div className="collapse navbar-collapse text-center">
            <ul className="navbar-nav ms-auto align-items-lg-center">

              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/report">Report Issue</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link btn btn-light rounded-pill px-3 mx-2" to="/login">
                  Login
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link btn btn-warning rounded-pill px-3 mx-2 text-dark fw-semibold active" to="/signup">
                  Sign Up
                </Link>
              </li>

            </ul>
          </div>
        </div>


      {/* Signup Form */}
      <section className="auth-page auth-page-signup page-animate">
        <div className="auth-glow"></div>
        <div className="auth-card auth-card-wide">

          <div className="auth-heading">
            <span className="auth-kicker">Join HelpHub</span>
            <h3>Create Account</h3>
            <p>Set up your profile and start reporting issues faster.</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">

            <input
              type="text"
              className="form-control auth-input"
              placeholder="Full Name"
              value={form.name}  //value comes from state
              onChange={(e) =>         //onChange updates state
                setForm({ ...form, name: e.target.value })   //{ ...form } spreads old values
              }
            />

            <input
              type="email"
              className="form-control auth-input"
              placeholder="Email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />

            <input
              type="password"
              className="form-control auth-input"
              placeholder="Password"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />

            <input
              type="password"
              className="form-control auth-input"
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={(e) =>
                setForm({ ...form, confirmPassword: e.target.value })
              }
            />

            <button className="btn auth-button w-100">
              Signup
            </button>

          </form>

          <div className="auth-links auth-links-single">
            <span>Already have an account?</span>
            <Link to="/login">Login</Link>
          </div>

        </div>
      </section>
    </>
  );
}

export default Signup;
