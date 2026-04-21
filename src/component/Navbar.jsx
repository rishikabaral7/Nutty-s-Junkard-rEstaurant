import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      closeMenu();
    }
  };

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
      // Don't close menu on scroll - let user control it
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>
      <style>{`
        @keyframes slideDownFade {
          from {
            transform: translateY(-20px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .menu-item {
          animation: slideDownFade 0.5s ease-out forwards;
        }
        .menu-item:nth-child(1) { animation-delay: 0.1s; }
        .menu-item:nth-child(2) { animation-delay: 0.2s; }
        .menu-item:nth-child(3) { animation-delay: 0.3s; }
        .menu-item:nth-child(4) { animation-delay: 0.4s; }
        .menu-item:nth-child(5) { animation-delay: 0.5s; }
        .close-btn {
          transition: transform 0.3s ease, scale 0.3s ease;
        }
        .close-btn:hover {
          transform: rotate(90deg) scale(1.1);
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
      <nav
        className={`fixed top-0 left-0 w-full z-30 flex justify-center items-center h-28 transition-all duration-300 ${
          isScrolled ? "bg-black/50 backdrop-blur-md" : "bg-transparent"
        }`}>
        <div className="w-full max-w-7xl mx-auto px-8 sm:px-6 md:px-15  lg:px-13 xl:px-12">
          <div className="flex justify-between items-center w-full">
            <div className="shrink-0">
              <img
                src={logo}
                alt="Logo"
                className="w-16 h-10 md:w-15 lg:w-30 lg:h-17 md:h-10 md:w-19 sm:w-18 sm:h-13"
              />
            </div>

            <ul className="hidden md:flex items-center gap-6 lg:gap-10 md:text-[16px] lg:text-[18px] font-medium text-white/75">
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `relative inline-flex items-center border-b-2 border-transparent pb-1 transition-all duration-300 ${
                      isActive
                        ? "text-yellow-300 border-yellow-300"
                        : "text-white/75 hover:text-white hover:border-yellow-300"
                    }`
                  }>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/menu"
                  className={({ isActive }) =>
                    `relative inline-flex items-center border-b-2 border-transparent pb-1 transition-all duration-300 ${
                      isActive
                        ? "text-yellow-300 border-yellow-300"
                        : "text-white/75 hover:text-white hover:border-yellow-300"
                    }`
                  }>
                  Menu
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/about"
                  className={({ isActive }) =>
                    `relative inline-flex items-center border-b-2 border-transparent pb-1 transition-all duration-300 ${
                      isActive
                        ? "text-yellow-300 border-yellow-300"
                        : "text-white/75 hover:text-white hover:border-yellow-300"
                    }`
                  }>
                  About
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/contact"
                  className={({ isActive }) =>
                    `relative inline-flex items-center border-b-2 border-transparent pb-1 transition-all duration-300 ${
                      isActive
                        ? "text-yellow-300 border-yellow-300"
                        : "text-white/75 hover:text-white hover:border-yellow-300"
                    }`
                  }>
                  Contact
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/career"
                  className={({ isActive }) =>
                    `relative inline-flex items-center border-b-2 border-transparent pb-1 transition-all duration-300 ${
                      isActive
                        ? "text-yellow-300 border-yellow-300"
                        : "text-white/75 hover:text-white hover:border-yellow-300"
                    }`
                  }>
                  Career
                </NavLink>
              </li>
            </ul>

            <button
              onClick={toggleMenu}
              className="md:hidden p-2 rounded-md text-white/75 hover:text-white hover:bg-white/10 transition-colors duration-200"
              aria-label="Toggle menu">
              <div className="w-6 h-6 flex flex-col justify-center items-center">
                <span
                  className={`block w-5 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? "rotate-45 translate-y-1" : "-translate-y-1"}`}></span>
                <span
                  className={`block w-5 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? "opacity-0" : "opacity-100"}`}></span>
                <span
                  className={`block w-5 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? "-rotate-45 -translate-y-1" : "translate-y-1"}`}></span>
              </div>
            </button>
          </div>
        </div>
      </nav>

      {isMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm animate-fade-in transition-opacity duration-500"
          onClick={handleOverlayClick}
        />
      )}

      {/* Mobile Navigation Menu */}
      <div
        className={`md:hidden fixed left-0 w-full bg-black/95 backdrop-blur-md border-t border-white/10 transition-all duration-500 z-50 ${
          isMenuOpen
            ? "translate-y-0 opacity-100 visible pointer-events-auto"
            : "-translate-y-full opacity-0 invisible pointer-events-none"
        }`}>
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          {/* Logo and Close Button */}
          {isMenuOpen && (
            <div className="flex justify-between items-center py-4">
              <div className="flex-1" />
              <img src={logo} alt="Logo" className="w-14 h-10 opacity-80" />
              <div className="flex-1 flex justify-end">
                <button
                  onClick={closeMenu}
                  className="close-btn p-2 rounded-md text-white/75 hover:text-white hover:bg-white/10 transition-colors duration-200"
                  aria-label="Close menu">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>
          )}
          <ul className="flex flex-col py-4 space-y-4">
            <li className="menu-item opacity-0">
              <NavLink
                to="/"
                onClick={closeMenu}
                className={({ isActive }) =>
                  `block py-2 px-4 rounded-md transition-all duration-300 ${
                    isActive
                      ? "text-yellow-300 bg-yellow-300/10"
                      : "text-white/75 hover:text-white hover:bg-white/10"
                  }`
                }>
                Home
              </NavLink>
            </li>
            <li className="menu-item opacity-0">
              <NavLink
                to="/menu"
                onClick={closeMenu}
                className={({ isActive }) =>
                  `block py-2 px-4 rounded-md transition-all duration-300 ${
                    isActive
                      ? "text-yellow-300 bg-yellow-300/10"
                      : "text-white/75 hover:text-white hover:bg-white/10"
                  }`
                }>
                Menu
              </NavLink>
            </li>
            <li className="menu-item opacity-0">
              <NavLink
                to="/about"
                onClick={closeMenu}
                className={({ isActive }) =>
                  `block py-2 px-4 rounded-md transition-all duration-300 ${
                    isActive
                      ? "text-yellow-300 bg-yellow-300/10"
                      : "text-white/75 hover:text-white hover:bg-white/10"
                  }`
                }>
                About
              </NavLink>
            </li>
            <li className="menu-item opacity-0">
              <NavLink
                to="/contact"
                onClick={closeMenu}
                className={({ isActive }) =>
                  `block py-2 px-4 rounded-md transition-all duration-300 ${
                    isActive
                      ? "text-yellow-300 bg-yellow-300/10"
                      : "text-white/75 hover:text-white hover:bg-white/10"
                  }`
                }>
                Contact
              </NavLink>
            </li>
            <li className="menu-item opacity-0">
              <NavLink
                to="/career"
                onClick={closeMenu}
                className={({ isActive }) =>
                  `block py-2 px-4 rounded-md transition-all duration-300 ${
                    isActive
                      ? "text-yellow-300 bg-yellow-300/10"
                      : "text-white/75 hover:text-white hover:bg-white/10"
                  }`
                }>
                Career
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
