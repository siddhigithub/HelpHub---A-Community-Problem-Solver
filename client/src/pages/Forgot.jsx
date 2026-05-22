import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { showToast } from "../utils/toast";

function Forgot() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedEmail = email.trim();
    const trimmedNewPass = newPass.trim();
    const trimmedConfirmPass = confirmPass.trim();

    if (!trimmedEmail || !trimmedNewPass || !trimmedConfirmPass) {
      showToast("All fields are required!", "danger");
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Case-insensitive email match
    const userIndex = users.findIndex(   //findIndex() returns index of matching user
      (u) =>
        u.email.toLowerCase().trim() ===
        trimmedEmail.toLowerCase().trim()   
    );

    if (userIndex === -1) { 
      showToast(
        "Email not found! Please enter a valid registered email.",
        "danger"
      );
      return;
    }

    if (trimmedNewPass !== trimmedConfirmPass) {
      showToast("Passwords do not match!", "danger");
      return;
    }

    let passwordPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/;

    if (!passwordPattern.test(trimmedNewPass)) {
      showToast(
        "Password must contain: 1 uppercase, 1 number, 1 symbol, min 6 chars.",
        "warning"
      );
      return;
    }

    // Update password
    users[userIndex].password = trimmedNewPass;
    localStorage.setItem("users", JSON.stringify(users));

    showToast("Password reset successful! Redirecting to login.", "success");

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <section className="auth-page auth-page-forgot page-animate">
      <div className="auth-glow"></div>
      <div className="auth-card auth-card-wide">
        <div className="auth-heading">
          <span className="auth-kicker">Account recovery</span>
          <h3>Reset Password</h3>
          <p>Enter your registered email and set a new password.</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <input
            type="email"
            className="form-control auth-input"
            placeholder="Registered email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            className="form-control auth-input"
            placeholder="New password"
            value={newPass}
            onChange={(e) => setNewPass(e.target.value)}
          />

          <input
            type="password"
            className="form-control auth-input"
            placeholder="Confirm new password"
            value={confirmPass}
            onChange={(e) => setConfirmPass(e.target.value)}
          />

          <button className="btn auth-button w-100">
            Reset Password
          </button>
        </form>

        <div className="auth-links auth-links-single">
          <Link to="/login">Back to Login</Link>
      </div>
      </div>
    </section>
  );
}

export default Forgot;
