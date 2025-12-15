import React from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import Home from "./Home";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";




function FoDashboard() {
  const location = useLocation();

  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom py-3">
        <div className="container-fluid px-4">
          {/* Center Logo */}
          <div className="position-absolute top-50 start-50 translate-middle">
            <img
              src="/src/assets/dole.png"
              alt="DOLE Logo"
              style={{ height: "50px" }}
            />
          </div>

          {/* Right side */}
          <div className="collapse navbar-collapse justify-content-end">
            <ul className="navbar-nav me-3">
              <li className="nav-item mx-2">
                <Link
                  to="/fo-dashboard/home"
                  className={`nav-link text-dark ${
                    location.pathname === "/fo-dashboard/home" ? "fw-bold" : ""
                  }`}
                >
                  HOME
                </Link>
              </li>
              <li>
                <Link
                  to="/FoProposals"
                  className={`nav-link text-dark ${
                    location.pathname === "/FoProposals" ? "fw-bold" : ""
                  }`}
                >
                  PROPOSALS
                </Link>
              </li>
            </ul>
            <i className="bi bi-person-circle fs-4"></i>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-grow-1 w-100 px-3 py-4">
        <Routes>
          <Route path="home" element={<Home />} />
        </Routes>
      </div>

      

      {/* Footer */}
      <footer
        className="text-white py-3 text-center mt-auto"
        style={{ backgroundColor: "#000000" }}
      >
        © 2025 Livelihood System
      </footer>
    </div>
  );
}

export default FoDashboard;
