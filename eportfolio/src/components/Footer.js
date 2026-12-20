import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin } from '@fortawesome/free-brands-svg-icons';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footerPar site-footer-inner">
        <p className="site-footer-label">Connect With Me</p>
        <a rel="noreferrer" target="_blank" href="https://www.linkedin.com/in/efra-ahsan-4b49a0228/">
          <FontAwesomeIcon icon={faLinkedin} className="site-footer-icon" />
        </a>
        <a href="mailto:efra.ahsan23@gmail.com?body=Efra says, hello. You may delete this message now.">
          <p>efra.ahsan23@gmail.com</p>
        </a>
        <a href="tel:+13609499164">
          <p>+1 (360) 949-9164</p>
        </a>
      </div>
    </footer>
  );
}
