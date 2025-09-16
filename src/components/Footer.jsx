import React from "react";
import "../css/Footer.css";   // 👈 keep imports at top

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-item">
          <span className="footer-icon">📧</span>
          <a href="mailto:bhujarkaromkar@gmail.com" className="footer-email">bhujarkaromkar@gmail.com</a>
        </div>
        <div className="footer-item">
          <span className="footer-icon">🔗</span>
          <a href="http://www.linkedin.com/in/omkar-bhujarkar" target="_blank" rel="noreferrer" className="footer-link">LinkedIn</a>
        </div>
      </div>
      <div className="footer-copyright">
        &copy; 2025 Movie App. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
