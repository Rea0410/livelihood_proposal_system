import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link, useLocation } from "react-router-dom";
// import 'bootstrap-icons/font/bootstrap-icons.css';

import React from "react";

const cellStyle = {
  borderLeft: 'none',
  borderRight: 'none',
  borderBottom: '1px solid #dee2e6',
  whiteSpace: 'normal',
  wordWrap: 'break-word',
  maxWidth: '200px', 
};


function RegionalOfficeIncoming() {

const location = useLocation();

const activeTabStyle = {
  borderBottom: '1px solid #000',
  transition: 'border-bottom 0.3s ease-in-out',
};


//Accept
const [showAcceptNotif, setShowAcceptNotif] = useState(false);

const handleAccept= () => {

  setShowAcceptNotif(true);

  const modal = bootstrap.Modal.getInstance(document.getElementById('accept'));
  modal.hide();

  setTimeout(() => {
    setShowAcceptNotif(false);
  }, 3000);
};

//Return
const [showReturnNotif, setShowReturnNotif] = useState(false);

const handleReturn= () => {
  
  setShowReturnNotif(true);

  const modal = bootstrap.Modal.getInstance(document.getElementById('return'));
  modal.hide();

  setTimeout(() => {
    setShowReturnNotif(false);
  }, 3000);
};

const incomingData = [
  {
    controlNumber: 'CN-001',
    date: 'June 1, 2025',
    title: 'Title 1 - Livelihood Program for Farmers',
    proponent: 'Aklan Field Office'
  },
  {
    controlNumber: 'CN-002',
    date: 'June 2, 2025',
    title: 'Title 2 - Startup Assistance for Farmers',
    proponent: 'Antique Field Office'
  }
];

const getUniqueValues = (data, key) => [...new Set(data.map(row => row[key]))];

const [filters, setFilters] = useState({
  proponent: [],
});

const handleCheckboxChange = (key, value, checked) => {
  setFilters(prev => {
    const current = prev[key] || [];
    const updated = checked
      ? [...current, value]
      : current.filter(item => item !== value);
    return { ...prev, [key]: updated };
  });
};

const handleFilterChange = (key, values) => {
  setFilters(prev => ({ ...prev, [key]: values }));
};

const filteredIncomingData = incomingData.filter(row => {
  return Object.keys(filters).every(key => {
    const selected = filters[key];
    return selected.length === 0 || selected.includes(row[key]);
  });
});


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
            {['/RegionalOffice/dashboard', '/RegionalOffice/incoming', '/RegionalOffice/proposals', '/RegionalOffice/history'].map((path, idx) => (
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

          {/* Account Icon */}
          <div className="d-flex align-items-center">
            <i className="bi bi-person-circle fs-4"></i>
          </div>
        </div>
      </div>
    </nav>

      <main className="ms-3 me-4 my-4 flex-grow-1">
<table className="table table-bordered table-hover align-middle" style={{ width: '100%' }}>
  <thead className="table">
    <tr>
      <th className="text-center align-middle" style={{ minWidth: '120px', maxWidth: '150px' }}>
        <span className="fw-semibold">Control Number</span>
      </th>

<th className="text-center align-middle" style={{ minWidth: '160px', maxWidth: '180px' }}>
  <span className="fw-semibold">Date</span>
</th>

      <th className="text-center align-middle" style={{ maxWidth: '500px', minWidth: '400px' }}>
        <span className="fw-semibold">Title</span>
      </th>

      {/* Proponent Filter */}
      <th style={{ position: 'relative' }}>
        <div className="dropdown">
          <button
            className="btn btn-light fw-semibold dropdown-toggle"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            Proponent
          </button>
          <ul className="dropdown-menu p-2" style={{ width: '200px' }}>
            <li className="form-check mb-1">
              <input
                className="form-check-input"
                type="checkbox"
                id="allProponent"
                checked={filters.proponent.length === 0}
                onChange={() => handleFilterChange('proponent', [])}
              />
              <label className="form-check-label" htmlFor="allProponent">All</label>
            </li>
            {getUniqueValues(incomingData, 'proponent').map((name, i) => (
              <li className="form-check mb-1" key={i}>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id={`proponent-${i}`}
                  checked={filters.proponent.includes(name)}
                  onChange={(e) =>
                    handleCheckboxChange('proponent', name, e.target.checked)
                  }
                />
                <label className="form-check-label" htmlFor={`proponent-${i}`}>
                  {name}
                </label>
              </li>
            ))}
          </ul>
        </div>
      </th>

      <th className="text-center align-middle"><span className="fw-semibold">Actions</span></th>
    </tr>
  </thead>

  <tbody>
    {filteredIncomingData.map((row, i) => (
      <tr key={i}>
        <td>{row.controlNumber}</td>
        <td>{row.date}</td>
        <td
          style={{
            whiteSpace: 'normal',
            wordWrap: 'break-word',
            maxWidth: '500px',
            minWidth: '400px'
          }}
        >
          {row.title}
        </td>
        <td>{row.proponent}</td>
        <td>
          <div className="d-flex gap-1 justify-content-center">
            <button
              className="btn btn-sm btn-primary me-2"
              data-bs-toggle="modal"
              data-bs-target="#viewProposal"
              style={{ width: '122px', height: '44px', borderRadius: '12px' }}
            >
              View
            </button>
            <button
              className="btn btn-sm btn-success me-2"
              data-bs-toggle="modal"
              data-bs-target="#acceptProposal"
              style={{ width: '122px', height: '44px', borderRadius: '12px' }}
            >
              Accept
            </button>
            <button
              className="btn btn-sm btn-warning"
              data-bs-toggle="modal"
              data-bs-target="#return"
              style={{ width: '122px', height: '44px', borderRadius: '12px' }}
            >
              Return
            </button>
          </div>
        </td>
      </tr>
    ))}
    {filteredIncomingData.length === 0 && (
      <tr>
        <td colSpan="5" className="text-center">No data found.</td>
      </tr>
    )}
  </tbody>
</table>

          <div
            className="modal fade"
            id="forward"
            tabIndex="-1"
            aria-labelledby="forwardLabel"
            aria-hidden="true"
          >
            <div className="modal-dialog modal-lg">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title fw-bold" id="forwardLabel">Forward Proposal</h5>
                  <button
                    type="button"
                    className="btn-close"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                  ></button>
                  </div>

                  <div className='modal-body'>
                    <div className="mb-3">
                    <label className="form-label" style={{ fontSize: '20px' }}>Send to:</label>
                    <select
                      className="form-select"
                      style={{ height: '52px', borderRadius: '12px' }}
                    >
                      <option>Select Recipient</option>
                      <option>Juan</option>
                      <option>Mary</option>
                      <option>James</option>
                    </select>
                  </div>

                  <div className="mb-3">
                    <label className="form-label" style={{ fontSize: '20px' }}>Remarks</label>
                    <textarea
                      className="form-control"
                      style={{ height: '137px', borderRadius: '12px' }}
                      placeholder="Enter remarks"
                    ></textarea>
                  </div>
                  </div>
                  <div className="modal-footer">
                    <button type="submit" className="btn btn-primary">
                      Forward
                    </button>
                    <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
                      Cancel
                    </button>
                  </div>

              </div>
            </div>
          </div>

          {showReturnNotif && (
            <div
              className="alert alert-success text-center position-fixed top-0 start-50 translate-middle-x mt-4 shadow"
              style={{ zIndex: 9999, width: '400px' }}
              role="alert"
            >
              ✅ Proposal returned!
            </div>
          )}
         
          <div
            className="modal fade"
            id="return"
            tabIndex="-1"
            aria-labelledby="returnLabel"
            aria-hidden="true"
          >
            <div className="modal-dialog modal-lg">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title fw-bold" id="returnLabel">Return Proposal</h5>
                  <button
                    type="button"
                    className="btn-close"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                  ></button>
                  </div>

                  <div className='modal-body'>
                    <div className="mb-3">
                    <label className="form-label" style={{ fontSize: '20px' }}>Send to:</label>
                    <select
                      className="form-select"
                      style={{ height: '52px', borderRadius: '12px' }}
                    >
                      <option>Select Recipient</option>
                      <option>Aklan Field Office</option>
                      <option>Antique Field Office</option>
                      <option>Negros Occidental Field Office</option>
                    </select>
                  </div>

                  <div className="mb-3">
                    <label className="form-label" style={{ fontSize: '20px' }}>Remarks</label>
                    <textarea
                      className="form-control"
                      style={{ height: '137px', borderRadius: '12px' }}
                      placeholder="Enter remarks"
                    ></textarea>
                  </div>
                  </div>
                  <div className="modal-footer">
                  
                    <button type="button" className="btn btn-warning"
                      data-bs-dismiss="modal" 
                      onClick={() => {
                        setShowReturnNotif(true);
                        setTimeout(() => setShowReturnNotif(false), 3000);
                      }}>Return</button>
                    <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
                      Cancel
                    </button>
                  </div>

              </div>
            </div>
          </div>

         
<div className="modal fade" id="viewProposal" tabIndex="-1" aria-labelledby="viewProposalLabel" aria-hidden="true">
  <div className="modal-dialog modal-xl">
    <div className="modal-content" style={{ border: '1px solid #000', backgroundColor: '#fff' }}>
      <div className="modal-header">
        <h5 className="modal-title fw-bold" id="viewProposalLabel">View Proposal</h5>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
      </div>

      <hr className="m-0" />

      <div className="modal-body p-4">
        {[
          { label: 'Control Number', value: 'CN-2025-001' },
          { label: 'Title', value: 'Livelihood Program for Farmers' },
          { label: 'Proponent', value: 'LGU - Municipality of Sampletown' },
          { label: 'Location', value: 'Brgy. Poblacion, Sampletown' }
        ].map(({ label, value }, index) => (
          <div className="mb-4" key={index}>
            <label className="form-label fw-semibold" style={{ fontSize: '20px' }}>{label}:</label>
            <input
              type="text"
              className="form-control"
              style={{ height: '72px', textAlign: 'left' }}
              readOnly
              value={value}
            />
          </div>
        ))}

        <div className="row mb-4">
          <div className="col-md-6">
            <label className="form-label fw-semibold" style={{ fontSize: '20px' }}>Type:</label>
            <input
              type="text"
              className="form-control"
              style={{ height: '72px', textAlign: 'left' }}
              readOnly
              value="Group"
            />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold" style={{ fontSize: '20px' }}>Purpose of the Project:</label>
            <input
              type="text"
              className="form-control"
              style={{ height: '72px', textAlign: 'left' }}
              readOnly
              value="Formation"
            />
          </div>
        </div>

        <div className="row mb-4">
          <div className="col-md-6">
            <label className="form-label fw-semibold" style={{ fontSize: '20px' }}>No. of Beneficiaries:</label>
            <input
              type="text"
              className="form-control"
              style={{ height: '72px', textAlign: 'left' }}
              readOnly
              value="25"
            />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold" style={{ fontSize: '20px' }}>No. of Females:</label>
            <input
              type="text"
              className="form-control"
              style={{ height: '72px', textAlign: 'left' }}
              readOnly
              value="25"
            />
          </div>
        </div>

        <div className="row mb-4">
          <div className="col-12">
            <label className="form-label fw-semibold" style={{ fontSize: '20px' }}>DOLE Outlay:</label>
            <input
              type="text"
              className="form-control"
              style={{ height: '72px', textAlign: 'left' }}
              readOnly
              value="₱25,000,000.00"
            />
          </div>
        </div>

        <label className="fw-semibold mb-3" style={{ fontSize: '20px' }}>Uploaded Files</label>
        <div className="row">
          {[
            { filename: 'File_1.pdf', remark: 'Signed agreement' },
            { filename: 'File_2.pdf', remark: 'Proposal document' }
          ].map((file, idx) => (
            <div className="col-md-12 mb-3" key={idx}>
              <div className="row">
                <div className="col-md-6">
                  <div
                    className="d-flex justify-content-between align-items-center bg-light rounded px-3"
                    style={{ height: '60px' }}
                  >
                    <span>{file.filename}</span>
                    {/* <button className="btn btn-sm btn-primary rounded">View</button> */}
                  </div>
                </div>
                <div className="col-md-6">
                  <div
                    className="rounded"
                    style={{
                      height: '60px',
                      backgroundColor: '#f8f9fa',
                      padding: '0.5rem 1rem',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                  >
                    <span className="text-muted fw-semibold">Remarks:</span>
                    <span className="ms-2">{file.remark}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
</div>

{showAcceptNotif && (
  <div
    className="alert alert-success text-center position-fixed top-0 start-50 translate-middle-x mt-4 shadow"
    style={{ zIndex: 9999, width: '400px' }}
    role="alert"
  >
    ✅ Proposal accepted!
  </div>
)}
          
    <div className="modal fade" id="acceptProposal" tabIndex="-1" aria-labelledby="acceptProposalLabel" aria-hidden="true">
      <div className="modal-dialog" role="document">
        <div className="modal-content">

          
          <div className="modal-header">
            <h5 className="modal-title fw-bold" id="acceptProposalLabel">Accept Proposal?</h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>

        
          <div className="modal-body">
            <p>Are you sure you want to accept this proposal?</p>

            
            <div className="form-group mt-3">
              <label htmlFor="approvalRemarks" className="fw-semibold">Remarks:</label>
              <textarea className="form-control" id="approvalRemarks" rows="3" placeholder="Add any remarks here..."></textarea>
            </div>
          </div>

          
          <div className="modal-footer">
            <button type="button" className="btn btn-success"
              data-bs-dismiss="modal" // This closes the modal automatically
              onClick={() => {
                setShowAcceptNotif(true);
                setTimeout(() => setShowAcceptNotif(false), 3000);
              }}>Accept</button>

            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
          </div>

        </div>
      </div>
    </div>
      </main>

      <footer className="text-white text-center py-3 mt-auto" style={{ backgroundColor: '#000000'}}>
        © 2025 Livelihood System
      </footer>
    </div>
  );
}

export default RegionalOfficeIncoming;
