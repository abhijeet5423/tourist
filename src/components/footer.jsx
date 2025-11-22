import React from "react";
import "./styles/Footer.css";
import { FaInstagram, FaFacebookF, FaTwitter, FaGlobe } from "react-icons/fa";
import footerVideo from "../assets/footer.mp4"; // ✅ Import video here

const Footer = () => {
  return (
    <footer className="footer">
      <video
        className="footerVideo"
        src={footerVideo}
        autoPlay
        loop
        muted
        playsInline
      />

      <div className="footerGradient"></div>
      <div className="footerOverlay"></div>

      {/* Rest of your footer */}
      <div className="footerContainer">
        <div className="footerLeft">
          <h2 className="footerTitle">TravelXplore</h2>
          <p className="footerTagline">
            Explore the world with us — your next adventure awaits!
          </p>
        </div>

        <div className="footerCenter">
         <div className="footerForm">
  <h3>Contact</h3>

  <form className="contactForm">
    <input type="text" placeholder="Your Name" required />
    <input type="email" placeholder="Your Email" required />
    <textarea placeholder="Message" rows="3" required></textarea>
    <button type="submit">Send</button>
  </form>
</div>

        </div>

        <div className="footerRight">
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            <FaInstagram className="icon" />
          </a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer">
            <FaFacebookF className="icon" />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer">
            <FaTwitter className="icon" />
          </a>
          <a href="https://yourportfolio.com" target="_blank" rel="noreferrer">
            <FaGlobe className="icon" />
          </a>
        </div>
      </div>

      <div className="footerBottom">
        <p>© 2025 TravelXplore | Designed by <span>Abhijeet Shukla</span></p>
      </div>
    </footer>
  );
};

export default Footer;
