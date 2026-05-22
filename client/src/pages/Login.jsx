import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { showToast } from "../utils/toast";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const triggerUpdate = () => {
    window.dispatchEvent(new Event("storage"));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true); //Show loading state

    const trimmedEmail = email.trim(); //Removes unnecessary spaces from input.
    const trimmedPass = password.trim();

    if (!trimmedEmail || !trimmedPass) {  // if email or pass is empty show error
      showToast("All fields are required!", "danger");
      setLoading(false);
      return;
    }

    // ================= MASTER ADMIN =================
    if (
      trimmedEmail === "admin@helphub.com" &&
      trimmedPass === "Admin@123"
    ) {
      localStorage.setItem("adminLoggedIn", "true");
      localStorage.setItem("role", "admin");
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("loggedUserName", "Admin");
      localStorage.removeItem("welcomeShown");

      triggerUpdate();   
      navigate("/admin", { replace: true });  //replace: true prevents going back to login page
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];  //Retrieve stored users
    const admins = JSON.parse(localStorage.getItem("adminUsers")) || []; //Convert JSON string back to JavaScript object

    const foundUser = users.find(
      (u) => u.email.toLowerCase() === trimmedEmail.toLowerCase()  // find matching email and it is case in-sensitive
    );

    const foundAdmin = admins.find(  // same as email and pass
      (a) => a.email.toLowerCase() === trimmedEmail.toLowerCase()
    );

    if (!foundUser && !foundAdmin) {
      showToast("User not found!", "danger");  // if not found then show the following msg
      setLoading(false);
      return;
    }

    const correctPass = foundUser
      ? foundUser.password
      : foundAdmin.password;

    if (correctPass !== trimmedPass) {
      showToast("Incorrect password!", "danger");
      setLoading(false);
      return;
    }

    // ================= ADMIN LOGIN =================
    if (foundAdmin) {
      localStorage.setItem("adminLoggedIn", "true");  //Store user info in localStorage
      localStorage.setItem("role", "admin");
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("loggedUserName", "Admin");
      localStorage.removeItem("welcomeShown");

      triggerUpdate();   
      navigate("/admin", { replace: true });
      return;
    }

    // ================= USER LOGIN =================
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("role", "user");
    localStorage.setItem("loggedUserEmail", foundUser.email);
    localStorage.setItem("loggedUserName", foundUser.name);
    localStorage.removeItem("welcomeShown");

    triggerUpdate();   
    navigate("/", { replace: true });
  };

  return (
    <section className="auth-page auth-page-login page-animate">
      <div className="auth-glow"></div>
      <div className="auth-card">
        <div className="auth-heading">
          <span className="auth-kicker">Welcome back</span>
          <h3>Login</h3>
          <p>Access your HelpHub workspace securely.</p>
        </div>

        <form onSubmit={handleLogin} className="auth-form">
          <input
            type="email"
            className="form-control auth-input"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}  //Input value is controlled by React state
          />

          <input
            type="password"
            className="form-control auth-input"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            className="btn auth-button w-100"
            disabled={loading}
          >
            {loading ? "Checking..." : "Login"}  {/*Button disabled when loading*/}
          </button>
        </form>

        <div className="auth-links">
          <Link to="/forgot">Forgot Password?</Link>
          <Link to="/signup">Create Account</Link>
        </div>
      </div>
    </section>
  );
}

export default Login;
