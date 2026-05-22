import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { showToast } from "../utils/toast";

function Report() {

  const [form, setForm] = useState({
    title: "",
    category: "",
    location: "",
    description: ""
  });

  const [reportCount, setReportCount] = useState(0);
  const [reports, setReports] = useState([]);

  const loggedUserName = localStorage.getItem("loggedUserName") || "Guest User";
  const loggedUserEmail = localStorage.getItem("loggedUserEmail") || "";

  const loadReports = () => {
    const allReports = JSON.parse(localStorage.getItem("issues")) || [];
    setReports(allReports);
    setReportCount(allReports.length);
  };

  // Load selected category from localStorage
  useEffect(() => {
    const selectedCategory = localStorage.getItem("selectedCategory");
    if (selectedCategory) {
      setForm(prev => ({ ...prev, category: selectedCategory }));
    }

    loadReports();

    window.addEventListener("storage", loadReports);

    return () => {
      window.removeEventListener("storage", loadReports);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const { title, category, location, description } = form;

    if (!title.trim() || !location.trim() || !description.trim() || !category) {
      showToast("All fields are required", "danger");
      return;
    }

    // Same logic as your JS
    const report = {
      id: Date.now(),
      title: title.trim(),
      category: category.trim(),
      location: location.trim(),
      description: description.trim(),
      user: loggedUserName,
      userEmail: loggedUserEmail,
      status: "Pending",
      date: new Date().toLocaleString(),
      replies: []
    };

    const allReports = JSON.parse(localStorage.getItem("issues")) || [];
    allReports.push(report);

    localStorage.setItem("issues", JSON.stringify(allReports));
    window.dispatchEvent(new Event("storage"));

    showToast("Issue reported successfully!", "success");

    setForm({
      title: "",
      category: "",
      location: "",
      description: ""
    });

    setReportCount(allReports.length);
  };

  const userReports = reports.filter((report) =>
    report.userEmail
      ? report.userEmail === loggedUserEmail
      : report.user === loggedUserName
  );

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

      {/* Report Section */}
      <section className="container py-5 page-animate">
        <h2 className="text-center fw-bold mb-4">
          Report a Community Issue
        </h2>

        <div className="row justify-content-center">
          <div className="col-md-8">

            <div className="card p-4 shadow-lg border-0 card-animate">

              <form onSubmit={handleSubmit}>

                {/* Title */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Issue Title
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter title of the issue"
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                  />
                </div>

                {/* Category */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Category
                  </label>
                  <select
                    className="form-select"
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                  >
                    <option value="">Select category</option>
                    <option>Roads</option>
                    <option>Water</option>
                    <option>Electricity</option>
                    <option>Cleanliness</option>
                    <option>Safety</option>
                    <option>Suggestions</option>
                  </select>
                </div>

                {/* Location */}
<div className="mb-3">
  <label className="form-label fw-semibold">
    Area / Location
  </label>
  <select
    className="form-select"
    value={form.location}
    onChange={(e) =>
      setForm({ ...form, location: e.target.value })
    }
  >
    <option value="">Select area</option>
    <option>Borivali</option>
    <option>Kandivali</option>
    <option>Malad</option>
    <option>Goregoan</option>
    <option>Andheri</option>
    <option>Bandra</option>
  </select>
</div>

                {/* Description */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Description
                  </label>
                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Describe the issue in detail"
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                  />
                </div>

                <button type="submit" className="btn btn-primary w-100 btn-hover">
                  Submit Issue
                </button>

              </form>

            </div>
          </div>
        </div>
      </section>

      {/* Issue Count */}
      <p className="text-center text-secondary mb-5">
        <strong>{reportCount}</strong> issues reported so far
      </p>

      {userReports.length > 0 && (
        <section className="container pb-5">
          <h3 className="text-center fw-bold mb-4">
            Your Reported Issues
          </h3>

          <div className="row g-4">
            {userReports.map((report) => (
              <div className="col-md-6" key={report.id}>
                <div className="card issue-card p-3 shadow-sm h-100">
                  <div className="d-flex justify-content-between align-items-start gap-3">
                    <h5 className="fw-bold mb-2">{report.title}</h5>
                    <span className={`badge ${statusClass(report.status)}`}>
                      {report.status}
                    </span>
                  </div>

                  <p className="mb-1"><b>Category:</b> {report.category}</p>
                  <p className="mb-1"><b>Location:</b> {report.location}</p>
                  <p>{report.description}</p>

                  {(report.replies || []).length > 0 && (
                    <div className="issue-replies mt-3">
                      <h6 className="fw-bold">Reply on this issue</h6>
                      {(report.replies || []).map((reply, index) => (
                        <div className="alert alert-success py-2 mb-2" key={index}>
                          <p className="mb-1">{reply.message}</p>
                          <small>{reply.timestamp}</small>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

export default Report;
