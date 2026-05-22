function Footer() {
  return (
    <footer className="bg-primary text-white pt-4 pb-3 mt-5">
      <div className="container text-center">

        {/* Social Media Icons */}
        <div className="mb-3 d-flex justify-content-center gap-4">

          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
          >
            <i className="bi bi-twitter-x fs-4"></i>
          </a>

          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
          >
            <i className="bi bi-instagram fs-4"></i>
          </a>

          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
          >
            <i className="bi bi-facebook fs-4"></i>
          </a>

        </div>

        {/* Copyright */}
        <p className="mb-0 small">
          © {new Date().getFullYear()} <span className="fw-semibold">HelpHub</span>. All rights reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;