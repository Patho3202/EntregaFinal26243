import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <p className="footer__copyright">© 2026 - CompuMundo</p>

        <hr className="footer__divider" />

        <p className="footer__author">
          Desarrollado por: <strong>@mrahal</strong>
        </p>
      </div>
    </footer>
  );
}

export default Footer;