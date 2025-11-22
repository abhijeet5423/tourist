import React, { useState, useEffect } from "react";
import "./styles/navbar.css";
import { FaMoon, FaSun, FaBars, FaTimes, FaPlaneDeparture } from "react-icons/fa";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Load theme on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("darkMode") === "true";
    setDarkMode(savedTheme);
    document.body.className = savedTheme ? "dark-theme" : "light-theme";
  }, []);

  // Save theme change
  useEffect(() => {
    document.body.className = darkMode ? "dark-theme" : "light-theme";
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  // Scroll blur
  useEffect(() => {
    const handleScroll = () => {
      const nav = document.querySelector(".navbar");
      if (window.scrollY > 10) nav.classList.add("scrolled");
      else nav.classList.remove("scrolled");
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={`navbar ${menuOpen ? "active" : ""}`}>
      
      {/* Logo Section */}
      <div className="logo">
        <FaPlaneDeparture className="logo-icon" />
        <h2>TravelXplore</h2>
      </div>

      {/* Navigation Links */}
      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li onClick={closeMenu}>
          <a href="#home">Home</a>
        </li>
        <li onClick={closeMenu}>
          <a href="#destinations">Destinations</a>
        </li>
        
        <li onClick={closeMenu}>
          <a href="#about">About</a>
        </li>
        <li onClick={closeMenu}>
          <a href="#contact">Contact</a>
        </li>

        {/* Mobile CTA */}
        <li className="book-now-mobile" onClick={closeMenu}>
          <button className="book-now">Book Now</button>
        </li>
      </ul>

      {/* Right Section */}
      <div className="nav-right">
        {/* Theme Toggle */}
        <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>

        {/* Desktop CTA */}
        <div className="desktop-cta">
          <button className="book-now">Book Now</button>
        </div>

        {/* Hamburger Menu */}
        <button className="menu-toggle" onClick={toggleMenu}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </nav>
  );
}
