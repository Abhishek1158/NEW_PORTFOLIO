import React from 'react';
import 'boxicons/css/boxicons.min.css';
const SocialMedia = () => {
  return (
    <div className="social-media">
      <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer">
        <i className="bx bxl-instagram bx-tada"></i>
      </a>
      <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer">
        <i className="bx bxl-facebook bx-tada"></i>
      </a>
      <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer">
        <i className="bx bxl-twitter bx-tada"></i>
      </a>
      <a href="https://github.com/" target="_blank" rel="noopener noreferrer">
        <i className="bx bxl-github bx-tada"></i>
      </a>
      <a href="https://linkedin.com/" className="button" target="_blank" rel="noopener noreferrer">
        <i className="bx bxl-gmail bx-spin"></i> Contact.
      </a>
    </div>
  );
};

export default SocialMedia;
