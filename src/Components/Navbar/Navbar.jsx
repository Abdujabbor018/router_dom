import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "./img/Logo.png";

const Navbar = () => {
  return (
    <div className="navbar">
      <div className="container">
        <div className="navbar-container">
          <img src={logo} alt="" />

          <ul className="navbar-list">
            <li className="navbar-item">
              <Link to={"/about"} className="navbar-link">
                About Us
              </Link>
            </li>

            <li className="navbar-item">
              <Link to={"/"} className="navbar-link">
                Careers
              </Link>
            </li>

            <li className="navbar-item">
              <Link to={"/services"} className="navbar-link">
                Services
              </Link>
            </li>

            <li className="navbar-item">
              <Link to={"/"} className="navbar-link">
                Blog
              </Link>
            </li>

            <li className="navbar-item">
              <Link to={"/contactus"} className="navbar-link">
                Contact us
              </Link>
            </li>

            <button className="navbar-btn">Clone project</button>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
