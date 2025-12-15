import 'bootstrap/dist/css/bootstrap.min.css';
import { Link, useLocation } from "react-router-dom";
import React, { useEffect, useState } from "react";
import axios from "axios";

const cellStyle = {
  padding: '12px',
  verticalAlign: 'middle',
  borderLeft: 'none',
  borderRight: 'none',
  borderBottom: '1px solid #dee2e6',
};

function RegionalOfficeHistory() {
  const location = useLocation();
  const [proposals, setProposals] = useState([]);
  const [selectedProposal, setSelectedProposal] = useState(null);
  const [history, setHistory] = useState([]);

  // Load proposals once
  useEffect(() => {
    axios.get("http://localhost:5000/api/proposals")
      .then(res => setProposals(res.data))
      .catch(err => console.error("Error fetching proposals:", err));
  }, []);

  // When selecting proposal → fetch its history
  const openProposal = (proposal) => {
    setSelectedProposal(proposal);
    axios.get(`http://localhost:5000/api/proposals/history/${proposal.control_no}`)
      .then(res => setHistory(res.data))
      .catch(err => console.error("Error fetching history:", err));
  };

  return (
    <div className="d-flex flex-column min-vh-100">
        <nav className="navbar navbar-expand-lg navbar-light bg-white position-relative border-bottom py-3">
          <div className="container-fluid position-relative px-4">
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
    
            {/* Center Logo */}
            <div className="position-absolute top-50 start-50 translate-middle">
              <img src="/src/assets/dole.png" alt="Center Logo" style={{ height: '50px' }} />
            </div>
    
            <style>{`
              .react-nav-link {
                position: relative;
                display: inline-block;
                padding-bottom: 4px;
                text-decoration: none;
                color: inherit;
              }
    
              .react-nav-link::after {
                content: '';
                position: absolute;
                width: 0%;
                height: 1px;
                left: 0;
                bottom: 0;
                background-color: #000;
                // transition: width 0.3s ease;
              }
    
              .react-nav-link:hover::after,
              .react-nav-link.active::after {
                width: 100%;
              }
            `}</style>
    
    
            {/* Right Aligned Links and Icon */}
            <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
              <ul className="navbar-nav me-3">
                {['/home','/dashboard', '/incoming', '/proposals', '/history'].map((path, idx) => (
                  <li className="nav-item mx-2" key={idx}>
                  <Link
                    to={path}
                    className={`nav-link text-dark react-nav-link ${location.pathname === path ? 'active' : ''}`}
                  >
                    {path.replace('/', '').toUpperCase()}
                  </Link>
                  </li>
                ))}
              </ul>
    
             {/* Account Icon */}
    <div className="d-flex align-items-center">
      <i
        className="bi bi-person-circle fs-4"
        style={{ cursor: "pointer" }}
        onClick={() => {
          // Example: clear token and redirect
          localStorage.removeItem("token");
          window.location.href = "/";
        }}
      ></i>
    </div>
    
            </div>
          </div>
        </nav>

      <main className="ms-3 me-4 my-4 flex-grow-1">
        <table className="table table-hover table-bordered mt-4">
          <thead>
            <tr>
              {["Control Number", "Date", "Title", "Proponent", "Actions"].map((heading, i) => (
                <th key={i} className="text-center align-middle">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {proposals.map((row, idx) => (
              <tr key={idx}>
                <td className="text-center" style={cellStyle}>{row.control_no}</td>
               <td>{row.date ? new Date(row.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : "N/A"}</td>
                <td className="text-center" style={cellStyle}>{row.title}</td>
                <td className="text-center" style={cellStyle}>{row.proponent}</td>
                <td className="text-center" style={cellStyle}>
                  <button
                    className="btn btn-sm btn-primary"
                    data-bs-toggle="modal"
                    data-bs-target="#viewProposal"
                    onClick={() => openProposal(row)}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>

      {/* MODAL */}
      <div className="modal fade" id="viewProposal" tabIndex="-1">
        <div className="modal-dialog modal-xl">
          <div className="modal-content">
            {selectedProposal && (
              <>
                <div className="modal-header">
                  <h5 className="modal-title fw-bold">View Proposal</h5>
                  <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                </div>

                <div className="modal-body p-4">
                  <p><strong>Control No:</strong> {selectedProposal.control_no}</p>
                  <p><strong>Title:</strong> {selectedProposal.title}</p>
                  <p><strong>Proponent:</strong> {selectedProposal.proponent}</p>
                  <p><strong>Location:</strong> {selectedProposal.location}</p>
                  <p><strong>Type:</strong> {selectedProposal.type}</p>
                  <p><strong>Purpose:</strong> {selectedProposal.purpose}</p>

                  <h5 className="mt-4">History</h5>
                  <table className="table table-bordered">
                    <thead>
                      <tr>
                        <th>Date & Time</th>
                        <th>Performed By</th>
                        <th>Remarks</th>
                      </tr>
                    </thead>
                    <tbody>
                      {history.map((h, idx) => (
                        <tr key={idx}>
                          <td className="text-center" style={cellStyle}>
  {row.created_at && row.created_at !== "0000-00-00 00:00:00"
    ? new Date(row.created_at.replace(" ", "T")).toLocaleDateString()
    : "N/A"}
</td>
                          <td>{h.performed_by}</td>
                          <td>{h.remarks}</td>
                        </tr>
                      ))}
                      {history.length === 0 && (
                        <tr>
                          <td colSpan="3" className="text-center">No history yet.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <footer className="text-white text-center py-3 mt-auto" style={{ backgroundColor: '#000000' }}>
        © 2025 Livelihood System
      </footer>
    </div>
  );
}

export default RegionalOfficeHistory;
