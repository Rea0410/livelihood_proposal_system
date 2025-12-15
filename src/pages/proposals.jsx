import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import { Worker, Viewer } from "@react-pdf-viewer/core";
import "@react-pdf-viewer/core/lib/styles/index.css";
import { highlightPlugin } from "@react-pdf-viewer/highlight";
import Draggable from "react-draggable";

function RegionalOfficeProposals() {
  const location = useLocation();
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForwardNotif, setShowForwardNotif] = useState(false);
  const [showReturnNotif, setShowReturnNotif] = useState(false);
  const [selectedControlNo, setSelectedControlNo] = useState(null);
  const [selectedProposal, setSelectedProposal] = useState(null);
  const [message, setMessage] = useState("");
  const [highlightedFile, setHighlightedFile] = useState("");
  const [pdfModalOpen, setPdfModalOpen] = useState(false);
  const [notes, setNotes] = useState([]);
  // Sticky Notes
  const [showNotes, setShowNotes] = useState(false);

  const handleAddNote = () => {
  const newNote = {
    id: Date.now(),
    text: "New note",
    x: 100,
    y: 100,
  };
  setNotes((prev) => [...prev, newNote]);
};

const handleUpdateNote = (id, field, value) => {
  setNotes((prev) =>
    prev.map((note) => (note.id === id ? { ...note, [field]: value } : note))
  );
};

const handleSaveNotes = async () => {
  if (!selectedProposal) return;
  try {
    await axios.post("http://localhost:5000/api/notes/save", {
  control_no: selectedProposal.control_no,
  notes,
});
    alert("✅ Notes saved!");
  } catch (err) {
    console.error("Error saving notes:", err);
  }
};

const handleLoadNotes = async (control_no) => {
  try {
    const res = await axios.get(`http://localhost:5000/api/notes/${control_no}`);


    setNotes(res.data); // or res.data.notes, depende sa backend
  } catch (err) {
    console.error("Error loading notes:", err);
  }
};



  const [filters, setFilters] = useState({
    province: [],
    type: [],
    purpose: [],
    proponent: [],
  });

  // ✅ Fetch proposals when component mounts
  useEffect(() => {
    const fetchProposals = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/proposals");
        setProposals(res.data);
      } catch (err) {
        console.error("Error fetching proposals:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProposals();
  }, []);

  const highlightPluginInstance = highlightPlugin({
    trigger: "text-selection",
    renderHighlightContent: (props) => (
      <div
        style={{
          background: "#fff",
          padding: "4px 8px",
          border: "1px solid #ccc",
          borderRadius: "4px",
        }}
      >
      </div>
    ),
  });


  const handleViewFile = async (file) => {
  setHighlightedFile(file);
  if (!selectedProposal) return;

  try {
    // 🟢 Only load notes now
    await handleLoadNotes(selectedProposal.control_no);
  } catch (err) {
    console.error("Error loading notes:", err);
  }
};

  const handleCheckboxChange = (key, value, checked) => {
    setFilters((prev) => {
      const current = prev[key] || [];
      const updated = checked
        ? [...current, value]
        : current.filter((item) => item !== value);
      return { ...prev, [key]: updated };
    });
  };

  const filteredData = proposals.filter((row) =>
    Object.keys(filters).every((key) => {
      const selected = filters[key];
      return selected.length === 0 || selected.includes(row[key]);
    })
  );

  const handleForward = async (control_no) => {
    try {
      await axios.post("http://localhost:5000/api/proposals/history", {
        control_no,
        status: "Forwarded",
        remarks: "Proposal forwarded to next level",
        performed_by: "Regional Office",
      });
      setShowForwardNotif(true);
      setTimeout(() => setShowForwardNotif(false), 3000);
    } catch (err) {
      console.error(err);
      alert("❌ Failed to forward proposal");
    }
  };

  const handleReturn = async (control_no) => {
    try {
      await axios.post("http://localhost:5000/api/proposals/history", {
        control_no,
        status: "Returned",
        remarks: "Proposal returned for revision",
        performed_by: "Regional Office",
      });
      setShowReturnNotif(true);
      setTimeout(() => setShowReturnNotif(false), 3000);
    } catch (err) {
      console.error(err);
      alert("❌ Failed to return proposal");
    }
  };

  const handleHighlight = async () => {
    if (!selectedProposal || !selectedProposal.file_path) {
      setMessage("❌ No file to highlight");
      return;
    }

    const files = JSON.parse(selectedProposal.file_path);
    if (files.length === 0) {
      setMessage("❌ No file attached");
      return;
    }

    const filename = files[0];
    const highlights = [
      { page: 1, text: "Important", x: 50, y: 700, width: 200, height: 20 },
    ];

    try {
      const res = await axios.post("http://localhost:5000/api/highlight", {
        filename,
        highlights,
      });
      setMessage(res.data.message);
      setHighlightedFile(res.data.file);
    } catch (err) {
      console.error("Error highlighting PDF:", err);
      setMessage("❌ Failed to highlight PDF");
    }
  };

  const saveHighlightedFile = async () => {
    if (!selectedProposal || !highlightedFile) return;

    try {
      const res = await axios.post("http://localhost:5000/api/highlight/save", {
        control_no: selectedProposal.control_no,
        highlightedFile: highlightedFile,
      });
      alert(res.data.message);
    } catch (err) {
      console.error(err);
      alert("❌ Failed to save highlighted file");
    }
  };

  if (loading) return <div>Loading proposals...</div>;

  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white position-relative border-bottom py-3">
        <div className="container-fluid position-relative px-4">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="position-absolute top-50 start-50 translate-middle">
            <img
              src="/src/assets/dole.png"
              alt="Logo"
              style={{ height: "50px" }}
            />
          </div>
          <div
            className="collapse navbar-collapse justify-content-end"
            id="navbarNav"
          >
            <ul className="navbar-nav me-3">
              {[
                "/home",
                "/dashboard",
                "/incoming",
                "/proposals",
                "/history",
              ].map((path, idx) => (
                <li className="nav-item mx-2" key={idx}>
                  <Link
                    to={path}
                    className={`nav-link text-dark ${
                      location.pathname === path ? "active" : ""
                    }`}
                  >
                    {path.replace("/", "").toUpperCase()}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="d-flex align-items-center">
              <i
                className="bi bi-person-circle fs-4"
                style={{ cursor: "pointer" }}
                onClick={() => {
                  localStorage.removeItem("token");
                  window.location.href = "/";
                }}
              ></i>
            </div>
          </div>
        </div>
      </nav>

      {/* Main */}
      <main className="ms-3 me-4 my-4 flex-grow-1">
        <div className="d-flex justify-content-end align-items-center mb-3">
          <input
            type="text"
            className="form-control me-2"
            placeholder="Search title or control number"
            style={{
              width: "300px",
              height: "44px",
              borderRadius: "12px",
              fontSize: "14px",
              padding: "10px 12px",
            }}
          />
          <button
            className="btn btn-sm btn-primary"
            style={{
              width: "122px",
              height: "44px",
              borderRadius: "12px",
              fontSize: "14px",
              padding: "10px 12px",
            }}
          >
            Search
          </button>
        </div>

        <div
          style={{
            transform: "scale(0.85)",
            transformOrigin: "top left",
            width: "117.65%",
          }}
        >
          <table className="table table-bordered table-hover align-middle">
            <thead>
              <tr>
                <th>Control Number</th>
                <th>Date</th>
                <th>Title</th>
                <th>Proponent</th>
                <th>Type</th>
                <th>Purpose</th>
                <th>Beneficiaries</th>
                <th>DOLE Outlay</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.length > 0 ? (
                filteredData.map((row, i) => (
                  <tr key={i}>
                    <td>{row.control_no}</td>
                    <td>
                      {row.date
                        ? new Date(row.date).toLocaleDateString("en-US", {
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                          })
                        : "N/A"}
                    </td>
                    <td>{row.title}</td>
                    <td>{row.proponent}</td>
                    <td>{row.type}</td>
                    <td>{row.purpose}</td>
                    <td>{row.number_beneficiaries}</td>
                    <td>{row.dole_outlay}</td>
                    <td>
                      <div className="d-flex gap-1 justify-content-center">
                        <button
                          className="btn btn-primary btn-sm"
                          data-bs-toggle="modal"
                          data-bs-target="#viewProposalModal"
                          onClick={() => setSelectedProposal(row)}
                        >
                          View
                        </button>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => handleForward(row.control_no)}
                        >
                          Forward
                        </button>
                        <button
                          className="btn btn-warning btn-sm"
                          onClick={() => handleReturn(row.control_no)}
                        >
                          Return
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" className="text-center">
                    No data found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* ✅ View Proposal Modal */}
        <div
          className="modal fade"
          id="viewProposalModal"
          tabIndex="-1"
          aria-hidden="true"
        >
          <div
            className="modal-dialog modal-xl modal-dialog-centered"
            style={{ maxWidth: "90vw", height: "90vh" }}
          >
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">View Proposal</h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                ></button>
              </div>

              <div className="modal-body">
                {selectedProposal ? (
                  <>
                    <div className="row mb-3">
                      <div className="col-md-6">
                        <strong>Control No:</strong>{" "}
                        {selectedProposal.control_no}
                      </div>
                      <div className="col-md-6">
                        <strong>Title:</strong> {selectedProposal.title}
                      </div>
                    </div>
                    <div className="row mb-3">
                      <div className="col-md-6">
                        <strong>Proponent:</strong> {selectedProposal.proponent}
                      </div>
                      <div className="col-md-6">
                        <strong>Date:</strong>{" "}
                        {selectedProposal?.date
                          ? new Date(selectedProposal.date).toLocaleDateString(
                              "en-US",
                              {
                                month: "long",
                                day: "numeric",
                                year: "numeric",
                              }
                            )
                          : "N/A"}
                      </div>
                    </div>

                    {/* ✅ File list and PDF viewer */}
                    <strong>Attached Files:</strong>
                    {selectedProposal.file_path &&
                    JSON.parse(selectedProposal.file_path).length > 0 ? (
                      <>
                        <div className="list-group mt-2">
                          {JSON.parse(selectedProposal.file_path).map(
                            (file, idx) => (
                              <div
                                key={idx}
                                className="list-group-item d-flex justify-content-between align-items-center"
                              >
                                <span>📄 {file}</span>
                                <div>
                                  <button
                                    className="btn btn-outline-primary btn-sm"
                                    onClick={() => handleViewFile(file)}
                                  >
                                    View
                                  </button>
                                </div>
                              </div>
                            )
                          )}
                        </div>

                        {highlightedFile && (
                          <div className="mt-3" style={{ height: "900px" }}>
                            <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js">
                              <Viewer
                                fileUrl={`http://localhost:5000/uploads/${encodeURIComponent(
                                  highlightedFile
                                )}`}
                                plugins={[highlightPluginInstance]}
                              />
                            </Worker>

                            {/* 🟡 Sticky Notes Controls */}
<div className="mt-2 d-flex gap-2">
  <button className="btn btn-warning btn-sm" onClick={() => setShowNotes(!showNotes)}>
    {showNotes ? "Hide Notes" : "Show Notes"}
  </button>
  <button className="btn btn-secondary btn-sm" onClick={handleAddNote}>
    + Add Note
  </button>
  <button className="btn btn-success btn-sm" onClick={handleSaveNotes}>
    💾 Save Notes
  </button>
</div>

{/* 🧷 Sticky Notes Layer */}
{showNotes && (
  <div style={{ position: "relative", width: "100%", height: "900px" }}>
    {notes.map((note) => (
      <Draggable
        key={note.id}
        defaultPosition={{ x: note.x, y: note.y }}
        onStop={(e, data) => {
          handleUpdateNote(note.id, "x", data.x);
          handleUpdateNote(note.id, "y", data.y);
        }}
      >
        <div
          style={{
            position: "absolute",
            background: "yellow",
            padding: "8px",
            borderRadius: "6px",
            width: "160px",
            cursor: "move",
            boxShadow: "0px 2px 6px rgba(0,0,0,0.2)",
          }}
        >
          <textarea
            value={note.text}
            onChange={(e) => handleUpdateNote(note.id, "text", e.target.value)}
            style={{
              width: "100%",
              height: "80px",
              border: "none",
              background: "transparent",
              resize: "none",
              outline: "none",
            }}
          />
        </div>
      </Draggable>
    ))}
  </div>
)}
                          </div>
                        )}
                      </>
                    ) : (
                      <p className="text-muted mt-2">No files attached</p>
                    )}
                  </>
                ) : (
                  <p>No proposal selected.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer
        className="text-white text-center py-3 mt-auto"
        style={{ backgroundColor: "#000" }}
      >
        © 2025 Livelihood System
      </footer>
    </div>
  );
}

export default RegionalOfficeProposals;
