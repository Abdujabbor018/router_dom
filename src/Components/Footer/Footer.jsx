import React from "react";
import "./Footer.css";
import Logo from "./img/Logo (1).png";
import Facebook from "./img/facebook.png";
import Instagram from "./img/instagram.png";
import Youtube from "./img/youtube.png";
import Twitter from "./img/twitter.png";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container container">
        
        {/* LEFT */}
        <div className="footer-col">
          <img src={Logo} alt="Finsweet logo" className="footer-logo" />
          <h3 className="footer-text">
            Bespoke software <br /> solutions
          </h3>

          <div className="footer-logos">
            <img src={Facebook} alt="facebook" />
            <img src={Youtube} alt="youtube" />
            <img src={Instagram} alt="instagram" />
            <img src={Twitter} alt="twitter" />
          </div>

          <p className="footer-info">© All rights reserved – Finsweet</p>
        </div>

        {/* COMPANY */}
        <div className="footer-col">
          <h4 className="footer-title">Company</h4>
          <a href="#" className="footer-link">About Us</a>
          <a href="#" className="footer-link">Careers</a>
          <a href="#" className="footer-link">Services</a>
          <a href="#" className="footer-link">Blog</a>
        </div>

        {/* CONNECT */}
        <div className="footer-col">
          <h4 className="footer-title">Connect</h4>
          <a href="mailto:hi@finsweet.com" className="footer-link">
            hi@finsweet.com
          </a>
          <a href="tel:+1234567890" className="footer-link">
            +(123) 456-7890
          </a>
        </div>

        {/* NEWSLETTER */}
        <div className="footer-col">
          <h4 className="footer-title">Join Newsletter</h4>
          <input
            type="email"
            className="footer-input"
            placeholder="Type email here"
          />
          <button className="footer-button">Subscribe</button>

          <div className="footer-policy">
            <span>Privacy Policy</span>
            <span>Terms & Conditions</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
