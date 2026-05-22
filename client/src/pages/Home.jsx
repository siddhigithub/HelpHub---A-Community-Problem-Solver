import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import heroBg from "../assets/images/herobg.png";

function Home() {
  const [userName, setUserName] = useState("");
  const [role, setRole] = useState("");
  const [issues, setIssues] = useState([]);
  const navigate = useNavigate();

  const loadIssues = () => {
    setIssues(JSON.parse(localStorage.getItem("issues")) || []);
  };

  useEffect(() => {
    const name = localStorage.getItem("loggedUserName");
    const userRole = localStorage.getItem("role");
    if (name) {
      setUserName(name);
    }
    if (userRole) {
      setRole(userRole);
    }
    loadIssues();

    window.addEventListener("storage", loadIssues);

    return () => {
      window.removeEventListener("storage", loadIssues);
    };
  }, []);

  const handleCategoryClick = (category) => {
    localStorage.setItem("selectedCategory", category);
    navigate(role === "admin" ? "/admin" : "/report");
  };

  const recentIssues = [...issues].reverse().slice(0, 3);

  const statusClass = (status) => {
    if (status === "Resolved") {
      return "bg-success";
    }

    if (status === "Deleted") {
      return "bg-secondary";
    }

    return "bg-danger";
  };

  return (
    <>
    <div className="page-animate">
      {/* Greeting
      {userName && (
        <h3 className="fw-bold text-center mt-3">
          Welcome back, {userName}!
        </h3>
      )} */}

      {/* Hero Section */}
      <section
        className="hero d-flex justify-content-center align-items-center text-center"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "90vh"
        }}
      >
        <div className="container">
          <h1 className="fw-bold text-black display-5">
            Report, Resolve & Rebuild Your Community
          </h1>

          <Link
            to={role === "admin" ? "/admin" : "/report"}
            className="btn btn-lg btn-warning mt-3 fw-semibold"
          >
            {role === "admin" ? "View Reported Issues" : "Report an Issue"}
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="page-animate py-5 container">
        <h2 className="text-center fw-bold mb-4">
          Choose a Category
        </h2>

        <div className="row g-4 text-center">
          {[
            { icon: "bi-signpost", text: "Roads", color: "primary" },
            { icon: "bi-droplet-half", text: "Water", color: "info" },
            { icon: "bi-lightning-charge", text: "Electricity", color: "warning" },
            { icon: "bi-recycle", text: "Cleanliness", color: "success" },
            { icon: "bi-shield-check", text: "Safety", color: "danger" },
            { icon: "bi-chat-dots", text: "Suggestions", color: "secondary" },
          ].map((cat, index) => (                           
            <div key={index} className="col-md-4 col-lg-2">
              <button
                type="button"
                className="card category-card p-3 w-100 border-0 bg-white"
                onClick={() => handleCategoryClick(cat.text)}
              >
                <i className={`bi ${cat.icon} fs-1 text-${cat.color}`}></i>
                <p className="mt-2 fw-semibold">{cat.text}</p>             {/*Instead of hardcoding each category we use an array of objects*/}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Sample Issues */}
      <section className="bg-light py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-4">
            Recent Community Issues
          </h2>

          <div className="row g-4">
            {recentIssues.length === 0 ? (
              <div className="col-12">
                <div className="alert alert-info text-center mb-0">
                  No community issues reported yet.
                </div>
              </div>
            ) : (
              recentIssues.map((issue) => (
                <div className="col-md-4" key={issue.id}>
                  <div className="card issue-card shadow-sm h-100">
                    <div className="card-body">
                      <span className={`badge ${statusClass(issue.status)}`}>
                        {issue.status}
                      </span>
                      <h5 className="mt-2">{issue.title}</h5>
                      <p className="mb-1">Reported by: {issue.user}</p>
                      <p className="mb-0 text-secondary small">
                        {issue.category} - {issue.location}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="text-center mt-4">
            <Link to={role === "admin" ? "/admin" : "/report"} className="btn btn-primary">
              {role === "admin" ? "View Reported Issues" : "Report New Issue"}
            </Link>
          </div>
        </div>
      </section>
      </div>
    </>
  );
}

export default Home;
