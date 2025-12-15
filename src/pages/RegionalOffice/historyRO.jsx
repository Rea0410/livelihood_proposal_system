import 'bootstrap/dist/css/bootstrap.min.css';
import { Link, useLocation } from "react-router-dom";
import React from "react";

const cellStyle = {
  padding: '12px',
  verticalAlign: 'middle',
  borderLeft: 'none',
  borderRight: 'none',
  borderBottom: '1px solid #dee2e6',
};

function RegionalOfficeHistory() {
  const location = useLocation();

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
            }

            .react-nav-link:hover::after,
            .react-nav-link.active::after {
              width: 100%;
            }
          `}</style>

          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <ul className="navbar-nav me-3">
              {["/RegionalOffice/dashboard", "/RegionalOffice/incoming", "/RegionalOffice/proposals", "/RegionalOffice/history"].map((path, idx) => (
                <li className="nav-item mx-2" key={idx}>
                  <Link
                    to={path}
                    className={`nav-link text-dark react-nav-link ${location.pathname === path ? 'active' : ''}`}
                  >
                    {path.split('/').pop().toUpperCase()}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="d-flex align-items-center">
              <i className="bi bi-person-circle fs-4"></i>
            </div>
          </div>
        </div>
      </nav>

<main className="ms-3 me-4 my-4 flex-grow-1">

  <div className="d-flex justify-content-end align-items-center mb-3">
  <input
    type="text"
    className="form-control me-2"
    placeholder="Search title or control number"
    style={{
      width: '300px',
      height: '44px',
      borderRadius: '12px',
      fontSize: '14px',
      padding: '10px 12px',
    }}
  />
  <button
    className="btn btn-sm btn-primary"
    style={{
      width: '122px',
      height: '44px',
      borderRadius: '12px',
      fontSize: '14px',
      padding: '10px 12px',
    }}
  >
    Search
  </button>
</div>


  <table
    className="table table-hover table-bordered mt-4"
    style={{
      borderCollapse: 'collapse',
      border: '2px solid #dee2e6',
      width: '100%',
    }}
  >
    <thead>
      <tr>
        {["Control Number", "Date", "Title", "Proponent", "Actions"].map((heading, i) => (
<th
  key={i}
  className="text-center align-middle"
  style={{
    border: '1px solid #dee2e6',
    padding: '12px',
    maxWidth: heading === 'Title' ? '300px' : undefined,
    minWidth: heading === 'Title' ? '200px' : undefined,
  }}
>
  {heading}
</th>

        ))}
      </tr>
    </thead>
    <tbody>
      {[
        {
          control: '4672846264',
          date: '07-12-2025',
          title: 'Title 1',
          proponent: 'Iloilo Field Office',
        },
        {
          control: '4672846264',
          date: '07-12-2025',
          title: 'Title 2',
          proponent: 'Guimaras Field Office',
        },
      ].map((row, idx) => (
        <tr key={idx}>
          <td className="text-center" style={{ ...cellStyle, border: '1px solid #dee2e6' }}>{row.control}</td>
          <td className="text-center" style={{ ...cellStyle, border: '1px solid #dee2e6' }}>{row.date}</td>
          <td
            className="text-center"
            style={{
              ...cellStyle,
              border: '1px solid #dee2e6',
              maxWidth: '300px',
              minWidth: '200px',
              whiteSpace: 'normal',
              wordWrap: 'break-word',
              overflowWrap: 'break-word',
            }}
          >
            {row.title}
          </td>

          <td className="text-center" style={{ ...cellStyle, border: '1px solid #dee2e6' }}>{row.proponent}</td>
          <td className="text-center" style={{ ...cellStyle, border: '1px solid #dee2e6' }}>
            <button
              className="btn btn-sm btn-primary"
              data-bs-toggle="modal"
              data-bs-target="#viewProposal"
              style={{
                width: '122px',
                height: '44px',
                borderRadius: '12px',
              }}
            >
              View
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</main>

<div
  className="modal fade"
  id="viewProposal"
  tabIndex="-1"
  aria-labelledby="viewProposalLabel"
  aria-hidden="true"
>
  <div className="modal-dialog modal-xl">
    <div
      className="modal-content"
      style={{ border: '1px solid #000', backgroundColor: '#fff' }}
    >
      <div className="modal-header">
        <h5 className="modal-title fw-bold" id="viewProposalLabel">View Proposal</h5>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
      </div>

      <hr className="m-0" />

      <div className="modal-body p-4">
        {/* Sample Fields */}
        <div className="col-12 mb-4">
          <label className="form-label fw-semibold" style={{ fontSize: '20px' }}>Control Number:</label>
          <input type="text" className="form-control" value="CN-2025-001" readOnly style={{ height: '72px' }} />
        </div>

        <div className="col-12 mb-4">
          <label className="form-label fw-semibold" style={{ fontSize: '20px' }}>Title:</label>
          <input type="text" className="form-control" value="Livelihood Program for Farmers" readOnly style={{ height: '72px' }} />
        </div>

        <div className="row mb-4">
          <div className="col-md-6">
            <label className="form-label fw-semibold" style={{ fontSize: '20px' }}>Proponent:</label>
            <input type="text" className="form-control" value="Iloilo Field Office" readOnly style={{ height: '72px' }} />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold" style={{ fontSize: '20px' }}>Location:</label>
            <input type="text" className="form-control" value="Brgy. Poblacion, Sampletown" readOnly style={{ height: '72px' }} />
          </div>
        </div>

        <div className="row mb-4">
          <div className="col-md-6">
            <label className="form-label fw-semibold" style={{ fontSize: '20px' }}>Type:</label>
            <input type="text" className="form-control" value="Group" readOnly style={{ height: '72px' }} />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold" style={{ fontSize: '20px' }}>Purpose:</label>
            <input type="text" className="form-control" value="Formation" readOnly style={{ height: '72px' }} />
          </div>
        </div>

        <div className="row mb-4">
          <div className="col-12">
            <label className="form-label fw-semibold" style={{ fontSize: '20px' }}>Remarks:</label>
            <input type="text" className="form-control" value="kasjskdkd" readOnly style={{ height: '72px' }} />
          </div>
        </div>

        <div className="row">
          <div className="col-12">
            <label className="fw-semibold mb-3" style={{ fontSize: '20px' }}>History</label>
            <div className="table-responsive">
              <table className="table table-bordered">
                <thead className="table-light">
                  <tr>
                    <th style={{ fontWeight: 600 }}>Date & Time</th>
                    <th style={{ fontWeight: 600 }}>Level</th>
                    <th style={{ fontWeight: 600 }}>Remarks</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      date: '2025-07-01 10:15 AM',
                      performedBy: 'TSSD EPWW',
                      remarks: 'Initial submission of proposal.',
                    },
                    {
                      date: '2025-07-02 2:30 PM',
                      performedBy: 'RPMT',
                      remarks: 'Checked for completeness.',
                    },
                    {
                      date: '2025-07-03 9:30 AM',
                      performedBy: 'RD',
                      remarks: 'Approved for implementation.',
                    },
                  ].map((entry, idx) => (
                    <tr key={idx}>
                      <td>{entry.date}</td>
                      <td>{entry.performedBy}</td>
                      <td>{entry.remarks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>


      <footer className="text-white text-center py-3 mt-auto" style={{ backgroundColor: '#000000'}}>
        © 2025 Livelihood System
      </footer>
    </div>
  );
}

export default RegionalOfficeHistory;
