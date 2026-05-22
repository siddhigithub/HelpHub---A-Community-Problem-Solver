import { Link } from "react-router-dom";

function About() {
  return (
    <>

      
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">
            HelpHub
          </Link>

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
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link active" to="/about">About</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/report">Report Issue</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact</Link>
              </li>

              <li className="nav-item">
                <Link
                  className="nav-link btn btn-light rounded-pill px-3 mx-2"
                  to="/login"
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      

      {/* About Section */}
      <section className="container py-5">
        <h2 className="text-center fw-bold mb-4">Why HelpHub?</h2>

        <p className="text-center fs-5">
          HelpHub connects citizens with local authorities to identify and fix community issues faster.
        </p>

        <div className="row text-center mt-5 g-4">

          <div className="col-md-3 timeline-step">
            <div className="p-3 rounded bg-light shadow-sm">
              <i className="bi bi-pencil-square fs-1 text-primary"></i>
              <h5 className="mt-2">Report</h5>
              <p className="small">Quickly submit issues in your locality</p>
            </div>
          </div>

          <div className="col-md-3 timeline-step">
            <div className="p-3 rounded bg-light shadow-sm">
              <i className="bi bi-search fs-1 text-warning"></i>
              <h5 className="mt-2">Review</h5>
              <p className="small">Authorities verify details</p>
            </div>
          </div>

          <div className="col-md-3 timeline-step">
            <div className="p-3 rounded bg-light shadow-sm">
              <i className="bi bi-tools fs-1 text-success"></i>
              <h5 className="mt-2">Resolve</h5>
              <p className="small">Quick action and updates</p>
            </div>
          </div>

          <div className="col-md-3 timeline-step">
            <div className="p-3 rounded bg-light shadow-sm">
              <i className="bi bi-chat-dots fs-1 text-info"></i>
              <h5 className="mt-2">Feedback</h5>
              <p className="small">User confirms satisfaction</p>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

export default About;