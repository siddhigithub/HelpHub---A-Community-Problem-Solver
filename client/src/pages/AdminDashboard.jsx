import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { showToast } from "../utils/toast";

function AdminDashboard() {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [replyMessages, setReplyMessages] = useState({});

  const loadReports = () => {
    const storedReports =
      JSON.parse(localStorage.getItem("issues")) || [];
    setReports(storedReports);
  };

  useEffect(() => {
    loadReports();

    window.addEventListener("storage", loadReports);

    return () => {
      window.removeEventListener("storage", loadReports);
    };
  }, []);

  const updateStatus = (reportId, status) => {
    const message = (replyMessages[reportId] || "").trim();

    const updated = reports.map((report) => {
      if (report.id !== reportId) {
        return report;
      }

      return {
        ...report,
        status,
        replies: message
          ? [
              ...(report.replies || []),
              {
                message,
                status,
                timestamp: new Date().toLocaleString()
              }
            ]
          : report.replies || []
      };
    });

    localStorage.setItem("issues", JSON.stringify(updated));
    setReports(updated);
    setReplyMessages({ ...replyMessages, [reportId]: "" });
    window.dispatchEvent(new Event("storage"));
    showToast(`Issue marked as ${status}.`, "success");
  };

  const deleteReport = (reportId) => {
    const updated = reports.map((report) => {
      if (report.id !== reportId) {
        return report;
      }

      return {
        ...report,
        status: "Deleted",
        deletedAt: new Date().toLocaleString()
      };
    });

    localStorage.setItem("issues", JSON.stringify(updated));
    setReports(updated);
    window.dispatchEvent(new Event("storage"));
    showToast("Issue moved to deleted.", "warning");
  };

  const logoutAdmin = () => {
    localStorage.clear();
    navigate("/login", { replace: true });
  };

  const filteredReports = reports.filter((r) => {
    const matchesCategory =
      categoryFilter === "all" || r.category === categoryFilter;
    const matchesStatus =
      statusFilter === "all" || r.status === statusFilter;

    return matchesCategory && matchesStatus;
  });

  const statusBadgeClass = (status) => {
    if (status === "Resolved") {
      return "bg-success";
    }

    if (status === "Deleted") {
      return "bg-secondary";
    }

    return "bg-danger";
  };

  return (
    <div className="container mt-4 page-animate">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="fw-bold">Admin Dashboard</h3>
        {/* <button className="btn btn-danger btn-sm" onClick={logoutAdmin}>
          Logout
        </button> */}
      </div>

      <div className="row g-3 mb-3">
        <div className="col-md-4">
          <select
            className="form-select"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="all">All Categories</option>
            <option>Roads</option>
            <option>Water</option>
            <option>Electricity</option>
            <option>Cleanliness</option>
            <option>Safety</option>
            <option>Suggestions</option>
          </select>
        </div>

        <div className="col-md-4">
          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Issues</option>
            <option value="Pending">Pending Issues</option>
            <option value="Resolved">Resolved Issues</option>
            <option value="Deleted">Deleted Issues</option>
          </select>
        </div>
      </div>

      <div className="row g-3">
        {filteredReports.length === 0 && (
          <p>No reports found.</p>
        )}

        {filteredReports.map((r, index) => {
          const isResolved = r.status === "Resolved";
          const isDeleted = r.status === "Deleted";
          const actionsLocked = isResolved || isDeleted;

          return (
          <div className="col-md-4" key={r.id || index}>
            <div className="card issue-card p-3 shadow-sm h-100">
              <span className={`badge ${statusBadgeClass(r.status)}`}>
                {r.status}
              </span>

              <h5 className="mt-2">{r.title}</h5>
              <p><b>Category:</b> {r.category}</p>
              <p><b>Reported By:</b> {r.user}</p>
              <p><b>Location:</b> {r.location}</p>
              <p>{r.description}</p>
              {isDeleted && r.deletedAt && (
                <p className="text-secondary small mb-2">
                  <b>Deleted:</b> {r.deletedAt}
                </p>
              )}

              {(r.replies || []).length > 0 && (
                <div className="bg-light rounded p-2 mb-3">
                  <h6 className="fw-bold">Messages Sent</h6>
                  {(r.replies || []).map((reply, replyIndex) => (
                    <div className="border-top pt-2 mt-2" key={replyIndex}>
                      <p className="mb-1">{reply.message}</p>
                      <small className="text-muted">
                        {reply.status} on {reply.timestamp}
                      </small>
                    </div>
                  ))}
                </div>
              )}

              <textarea
                className="form-control mb-3"
                rows="2"
                placeholder="Optional message to user..."
                value={replyMessages[r.id] || ""}
                disabled={isDeleted}
                onChange={(e) =>
                  setReplyMessages({
                    ...replyMessages,
                    [r.id]: e.target.value
                  })
                }
              ></textarea>

              <div className="d-flex flex-wrap gap-2">
                <button
                  className="btn btn-warning btn-sm"
                  disabled={actionsLocked}
                  onClick={() => updateStatus(r.id, "Pending")}
                >
                  Mark Pending
                </button>

                <button
                  className="btn btn-success btn-sm"
                  disabled={isResolved || isDeleted}
                  onClick={() => updateStatus(r.id, "Resolved")}
                >
                  Mark Resolved
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  disabled={actionsLocked}
                  onClick={() => deleteReport(r.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
          );
        })}
      </div>
    </div>
  );
}

export default AdminDashboard;
