import { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { highlightPlugin } from "@react-pdf-viewer/highlight";
import "@react-pdf-viewer/highlight/lib/styles/index.css";
import { Worker, Viewer } from "@react-pdf-viewer/core";
import "@react-pdf-viewer/core/lib/styles/index.css";
import { useMemo } from "react";



function Incoming() {
  const location = useLocation();
  const navigate = useNavigate();
  const [incomingData, setIncomingData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProposal, setSelectedProposal] = useState(null);
  const [showReturnNotif, setShowReturnNotif] = useState(false);
  const [pdfToView, setPdfToView] = useState(null);
  const [pdfBlobUrl, setPdfBlobUrl] = useState(null);
  const [pdfComments, setPdfComments] = useState([]);
  const [selectedText, setSelectedText] = useState("");
const [notePosition, setNotePosition] = useState({ x: 0, y: 0 });
const [showNote, setShowNote] = useState(false);
const [notes, setNotes] = useState([]); // all notes
  




  

  // 🔹 PDF Highlight Plugin
 const highlightPluginInstance = highlightPlugin({
  highlights: pdfComments.map((c) => ({
    pageIndex: c.page,
    highlightAreas: c.highlight,
    note: c.comment,
  })),

  onHighlightAdded: async (props) => {
    const note = prompt("Enter comment:");
    if (!note) return;

    try {
      await axios.post("http://localhost:5000/api/incoming/comments", {
        pdf: pdfToView,
        comment: note,                    // 👈 store real note
        highlight: props.highlightAreas,  // 👈 selection areas
        page: props.pageIndex,
      });

      // Re-fetch updated comments
      const res = await axios.get(
        `http://localhost:5000/api/incoming/comments/${encodeURIComponent(pdfToView)}`
      );
      setPdfComments(res.data);

    } catch (err) {
      alert("Error saving comment");
    }
  },
});


  

  // 🔹 Fetch incoming proposals
  useEffect(() => {
    const fetchIncoming = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/incoming");
        setIncomingData(res.data);
      } catch (err) {
        console.error("Error fetching proposals:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchIncoming();
  }, []);

  // 🔹 Accept proposal
  const handleAccept = async (proposal) => {
    try {
      await axios.post(`http://localhost:5000/api/incoming/accept/${proposal.id}`);
      setIncomingData((prev) => prev.filter((p) => p.id !== proposal.id));
      navigate("/proposals");
    } catch (err) {
      console.error("Error accepting proposal:", err);
      alert("❌ Failed to accept proposal. Try again.");
    }
  };

  // 🔹 Return proposal
  const handleReturn = (controlNo) => {
    alert(`Returned proposal: ${controlNo}`);
    setShowReturnNotif(true);
    setTimeout(() => setShowReturnNotif(false), 3000);
  };

  
  
  
  // 🔹 View file (PDF/Image) safely
 const handleViewFile = async (fileName) => {
  if (!fileName) return;

  const cleanFileName = fileName.trim();
  setPdfToView(cleanFileName);
  setPdfBlobUrl(null);
  setPdfComments([]);
  setNotes([]); // RESET sticky notes every time we open a file

  try {
    // 1️⃣ Fetch the FILE as Blob
    const fileRes = await axios.get(
      `http://localhost:5000/uploads/${encodeURIComponent(cleanFileName)}`,
      { responseType: "blob" }
    );
    setPdfBlobUrl(URL.createObjectURL(fileRes.data));

    // 2️⃣ PDF COMMENTS (highlight type)
    if (cleanFileName.toLowerCase().endsWith(".pdf")) {
      try {
        const commentsRes = await axios.get(
          `http://localhost:5000/api/incoming/comments/${encodeURIComponent(cleanFileName)}`
        );
        setPdfComments(commentsRes.data || []);
      } catch (err) {
        console.warn("No comments found:", err);
        setPdfComments([]);
      }
    } else {
      setPdfComments([]);
    }

    // 3️⃣ FETCH STICKY NOTES from DB
    try {
      const stickyRes = await axios.get(
        `http://localhost:5000/api/incoming/stickynotes/${encodeURIComponent(cleanFileName)}`
      );
      setNotes(stickyRes.data || []);   // LOAD to UI
    } catch (err) {
      console.warn("No sticky notes yet:", err);
      setNotes([]); // Empty if wala pa
    }
  } catch (err) {
    console.error("File not found on server:", err);
    alert("File not found on server. Make sure it was uploaded.");
  }
};


const handleTextSelection = (e) => {
  const selection = window.getSelection();
  const text = selection.toString();

  if (text.length > 0) {
    const rect = selection.getRangeAt(0).getBoundingClientRect();
    setSelectedText(text);
    setNotePosition({ x: rect.right + 5, y: rect.top + window.scrollY });
    setShowNote(true);
  }
};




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
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="position-absolute top-50 start-50 translate-middle">
            <img src="/src/assets/dole.png" alt="Center Logo" style={{ height: "50px" }} />
          </div>

          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <ul className="navbar-nav me-3">
              {["/home", "/dashboard", "/incoming", "/proposals", "/history"].map((path, idx) => (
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

      {/* Table */}
      {loading ? (
        <p className="text-center mt-4">Loading proposals...</p>
      ) : (
        <table className="table table-bordered table-hover align-middle w-100 mt-3">
          <thead>
            <tr>
              <th>Control Number</th>
              <th>Date</th>
              <th>Title</th>
              <th>Proponent</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {incomingData.length > 0 ? (
              incomingData.map((row, i) => (
                <tr key={i}>
                  <td>{row.control_no}</td>
                  <td>
                    {row.created_at
                      ? new Date(row.created_at).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })
                      : "N/A"}
                  </td>
                  <td>{row.title}</td>
                  <td>{row.proponent}</td>
                  <td>
                    <button
                      className="btn btn-primary btn-sm"
                      data-bs-toggle="modal"
                      data-bs-target="#viewProposalModal"
                      onClick={() => setSelectedProposal(row)}
                    >
                      View
                    </button>

                    <button
                      className="btn btn-success btn-sm ms-2"
                      onClick={() => handleAccept(row)}
                    >
                      Accept
                    </button>

                    <button
                      className="btn btn-warning btn-sm ms-2"
                      data-bs-toggle="modal"
                      data-bs-target="#returnModal"
                      onClick={() => setSelectedProposal(row)}
                    >
                      Return
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center">
                  No proposals found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}

      {/* 🔹 View Proposal Modal */}
      <div className="modal fade" id="viewProposalModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">View Proposal</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              {selectedProposal ? (
                <>
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <strong>Control No:</strong> {selectedProposal.control_no}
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
                      {selectedProposal?.created_at
                        ? new Date(selectedProposal.created_at).toLocaleDateString("en-US", {
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                          })
                        : "N/A"}
                    </div>
                  </div>

                 <strong>Attached Files:</strong>
{(() => {
  let files = [];

  try {
    if (selectedProposal?.file_path) {
      const parsed = JSON.parse(selectedProposal.file_path);

      if (Array.isArray(parsed)) {
        files = parsed;
      } else if (typeof parsed === "string" && parsed.trim() !== "" && parsed !== "null") {
        files = [parsed];
      } else {
        files = [];
      }
    }
  } catch (e) {
    console.error("Invalid JSON in file_path:", e);
    files = [];
  }

  return files.length > 0 ? (
    <div className="list-group mt-2">
      {files.map((file, idx) => {
        const cleanFile = file.replace(/\.{2,}/g, ".").trim();
        return (
          <div key={idx} className="list-group-item d-flex justify-content-between align-items-center">
            <span>📄 {cleanFile}</span>
            <button
              className="btn btn-outline-primary btn-sm"
              onClick={() => handleViewFile(cleanFile)}
            >
              View
            </button>
          </div>
        );
      })}
    </div>
  ) : (
    <p className="text-muted mt-2">No files attached</p>
  );
})()}

                

                  {/* PDF / Image Viewer */}
{pdfToView && (
  <div className="mt-3" style={{ maxHeight: "500px" }}>
    
    {/* TEXT SELECTION LISTENER */}
    <div onMouseUp={handleTextSelection} style={{ position: "relative" }}>

      {pdfBlobUrl ? (
        pdfToView.endsWith(".pdf") ? (
          <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js">
            <Viewer fileUrl={pdfBlobUrl} plugins={[highlightPluginInstance]} />
          </Worker>
        ) : (
          <img
            src={`http://localhost:5000/uploads/${encodeURIComponent(pdfToView)}`}
            alt="Attachment"
            style={{ maxWidth: "100%", maxHeight: "500px" }}
          />
        )
      ) : (
        <p className="text-muted mt-2">Loading file... please wait.</p>
      )}

      {/* 📌 STICKY NOTE POPUP */}
      {showNote && (
        <div
          style={{
            position: "absolute",
            top: notePosition.y,
            left: notePosition.x,
            background: "yellow",
            padding: "8px",
            border: "1px solid #333",
            borderRadius: "5px",
            zIndex: 9999,
            width: "200px",
          }}
        >
          <p><b>{selectedText}</b></p>
          <textarea
            className="form-control"
            placeholder="Your comment..."
            onBlur={async (e) => {
  const newComment = e.target.value;

  if (newComment.trim() === "") return;

  // TEMPORARY save to UI
  setNotes([...notes, { text: selectedText, comment: newComment }]);
  setShowNote(false);

  try {
    await axios.post("http://localhost:5000/api/incoming/sticky-notes", {
      pdf: pdfToView,
      text: selectedText,
      comment: newComment,
      x: notePosition.x,
      y: notePosition.y,
    });
    console.log("Comment saved!");
  } catch (error) {
    console.error("Error saving sticky note:", error);
    alert("Failed to save note.");
  }
}}

          />
          <button className="btn btn-sm btn-dark mt-2" onClick={() => setShowNote(false)}>Close</button>
        </div>
      )}

    </div>

    {/* Close Button */}
    <button
      className="btn btn-secondary btn-sm mt-2 ms-2"
      onClick={() => {
        setPdfToView(null);
        setPdfBlobUrl(null);
      }}
    >
      Close Viewer
    </button>
  </div>
)}

{notes.length > 0 && (
  <div className="mt-3">
    <h5>Comments:</h5>
    {notes.map((n, i) => (
      <div key={i} className="border p-2 mb-2 bg-light">
        <b>{n.text}</b>: {n.comment}
      </div>
    ))}
  </div>
)}


                </>
              ) : (
                <p>No proposal selected.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Return Notification */}
      {showReturnNotif && (
        <div
          className="alert alert-success text-center position-fixed top-0 start-50 translate-middle-x mt-4 shadow"
          style={{ zIndex: 9999, width: "400px" }}
          role="alert"
        >
          ✅ Proposal returned!
        </div>
      )}
    </div>
  );
}

export default Incoming;
