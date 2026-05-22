import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { showToast } from "../utils/toast";

function Contact() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [feedbacks, setFeedbacks] = useState([]);
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyEmail, setReplyEmail] = useState("");
  const [replyMessage, setReplyMessage] = useState("");

  const role = localStorage.getItem("role");
  const loggedUserEmail = localStorage.getItem("loggedUserEmail");

  const loadFeedbacks = () => {
    setFeedbacks(JSON.parse(localStorage.getItem("feedbacks")) || []);
  };

  useEffect(() => {
    loadFeedbacks();

    window.addEventListener("storage", loadFeedbacks);

    return () => {
      window.removeEventListener("storage", loadFeedbacks);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    // Empty validation
    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      showToast("Please fill all fields!", "danger");
      return;
    }

    // Name validation
    if (trimmedName.length < 3) {
      showToast("Name must be at least 3 characters!", "warning");
      return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      showToast("Enter a valid email address!", "warning");
      return;
    }

    // Message validation
    if (trimmedMessage.length < 10) {
      showToast("Message should be at least 10 characters.", "warning");
      return;
    }

    // 10-second spam prevention
    const lastSent = localStorage.getItem("lastFeedbackTime");
    const now = Date.now();

    if (lastSent && now - lastSent < 10000) {
      showToast("Please wait 10 seconds before sending another message.", "info");
      return;
    }

    const feedback = {
      id: Date.now(),
      name: trimmedName,
      email: trimmedEmail,
      message: trimmedMessage,
      timestamp: new Date().toLocaleString(),
      replies: []
    };

    const feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];
    feedbacks.push(feedback);

    localStorage.setItem("feedbacks", JSON.stringify(feedbacks));
    localStorage.setItem("lastFeedbackTime", now);
    window.dispatchEvent(new Event("storage"));

    showToast("Message sent successfully!", "success");

    // Clear fields
    setName("");
    setEmail("");
    setMessage("");

    console.log("Feedback stored:", feedback);
  };

  const openReplyForm = (feedback) => {
    setReplyingTo(feedback.id || feedback.timestamp);
    setReplyEmail(feedback.email);
    setReplyMessage("");
  };

  const handleReplySubmit = (e, feedback) => {
    e.preventDefault();

    const trimmedEmail = replyEmail.trim();
    const trimmedReply = replyMessage.trim();

    if (!trimmedEmail || !trimmedReply) {
      showToast("Please fill all reply fields!", "danger");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      showToast("Enter a valid email address!", "warning");
      return;
    }

    if (trimmedReply.length < 5) {
      showToast("Reply should be at least 5 characters.", "warning");
      return;
    }

    const currentFeedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];
    const feedbackKey = feedback.id || feedback.timestamp;

    const updatedFeedbacks = currentFeedbacks.map((item) => {
      const itemKey = item.id || item.timestamp;

      if (itemKey !== feedbackKey) {
        return item;
      }

      return {
        ...item,
        replies: [
          ...(item.replies || []),
          {
            email: trimmedEmail,
            message: trimmedReply,
            timestamp: new Date().toLocaleString()
          }
        ]
      };
    });

    localStorage.setItem("feedbacks", JSON.stringify(updatedFeedbacks));
    window.dispatchEvent(new Event("storage"));
    setReplyingTo(null);
    setReplyEmail("");
    setReplyMessage("");
    showToast("Reply sent successfully!", "success");
  };

  const userReplies = feedbacks
    .filter((feedback) => feedback.email === loggedUserEmail)
    .flatMap((feedback) =>
      (feedback.replies || []).map((reply) => ({
        ...reply,
        query: feedback.message
      }))
    );

  if (role === "admin") {
    return (
      <section className="container py-5">
        <h2 className="fw-bold text-center mb-4">Messages Sent By Users</h2>

        {feedbacks.length === 0 ? (
          <div className="alert alert-info text-center">
            No messages found.
          </div>
        ) : (
          <div className="row g-4">
            {feedbacks.map((feedback, index) => {
              const feedbackKey = feedback.id || feedback.timestamp || index;
              const isReplying = replyingTo === feedbackKey;

              return (
                <div className="col-md-6" key={feedbackKey}>
                  <div className="card shadow-sm h-100">
                    <div className="card-body">
                      <h5 className="fw-bold mb-2">{feedback.name}</h5>
                      <p className="mb-1">
                        <strong>Email:</strong> {feedback.email}
                      </p>
                      <p className="mb-1">
                        <strong>Sent:</strong> {feedback.timestamp}
                      </p>
                      <p className="mt-3">{feedback.message}</p>

                      {(feedback.replies || []).length > 0 && (
                        <div className="bg-light rounded p-3 mb-3">
                          <h6 className="fw-bold">Replies</h6>
                          {(feedback.replies || []).map((reply, replyIndex) => (
                            <div className="border-top pt-2 mt-2" key={replyIndex}>
                              <p className="mb-1">{reply.message}</p>
                              <small className="text-muted">
                                Sent to {reply.email} on {reply.timestamp}
                              </small>
                            </div>
                          ))}
                        </div>
                      )}

                      {!isReplying ? (
                        <button
                          className="btn btn-primary"
                          onClick={() => openReplyForm(feedback)}
                        >
                          Reply to this
                        </button>
                      ) : (
                        <form onSubmit={(e) => handleReplySubmit(e, feedback)}>
                          <input
                            type="email"
                            className="form-control mb-3"
                            placeholder="Sender's Email Address"
                            value={replyEmail}
                            onChange={(e) => setReplyEmail(e.target.value)}
                            required
                          />

                          <textarea
                            className="form-control mb-3"
                            rows="3"
                            placeholder="Message to user..."
                            value={replyMessage}
                            onChange={(e) => setReplyMessage(e.target.value)}
                            required
                          ></textarea>

                          <button type="submit" className="btn btn-success me-2">
                            Send Reply
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => setReplyingTo(null)}
                          >
                            Cancel
                          </button>
                        </form>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    );
  }

  return (
    <>
      {/* Navbar */}
      
        <div className="container">
          

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navMenu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse text-center" id="navMenu">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/report">Report Issue</Link></li>
              <li className="nav-item"><Link className="nav-link active" to="/contact">Contact</Link></li>
              <li className="nav-item">
                <Link className="nav-link btn btn-light rounded-pill px-3 mx-2" to="/login">
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>

      {/* Contact Section */}
      <section className="container py-5">
        <h2 className="fw-bold text-center mb-4">Get in Touch</h2>

        <div className="row justify-content-center">
          <div className="col-md-6">

            <form onSubmit={handleSubmit} className="shadow p-4 bg-white rounded">

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                minLength={3}
              />

              <input
                type="email"
                className="form-control mb-3"
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <textarea
                className="form-control mb-3"
                rows="4"
                placeholder="Your Message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                minLength={10}
              ></textarea>

              <button type="submit" className="btn btn-primary w-100">
                Send Message
              </button>

            </form>

          </div>
        </div>

        {loggedUserEmail && userReplies.length > 0 && (
          <div className="row justify-content-center mt-4">
            <div className="col-md-6">
              <h4 className="fw-bold mb-3">Replies to Your Queries</h4>

              {userReplies.map((reply, index) => (
                <div className="alert alert-success" key={index}>
                  <p className="mb-1">
                    <strong>Your query:</strong> {reply.query}
                  </p>
                  <p className="mb-1">
                    <strong>Admin reply:</strong> {reply.message}
                  </p>
                  <small>{reply.timestamp}</small>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
}

export default Contact;
