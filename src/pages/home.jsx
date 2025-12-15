import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link, useLocation } from "react-router-dom";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import React from "react";
import 'bootstrap-icons/font/bootstrap-icons.css';
import axios from "axios";
import { useNavigate } from "react-router-dom";
import * as bootstrap from "bootstrap";




function Home() {
  const location = useLocation();
  const [selectedUploader, setSelectedUploader] = React.useState(null);
  const [optionalMode, setOptionalMode] = useState(true); 
  const navigate = useNavigate();
  const [doleOutlay, setDoleOutlay] = useState("");
  const [file, setFile] = useState(null); // ✅ state para sa file
  

  

const activeTabStyle = {
  borderBottom: '2px solid #000', 
  fontWeight: 'bold',
};

const [fileRemarks, setFileRemarks] = useState({});

const [uploadedFileData, setUploadedFileData] = useState({});

const handleRemarkChange = (e, docName) => {
  setFileRemarks((prev) => ({
    ...prev,
    [docName]: e.target.value,
  }));
};

const handleFileChange = (e, docName) => {
  const newFiles = Array.from(e.target.files);

  setUploadedFileData((prev) => ({
    ...prev,
    [docName]: [...(prev[docName] || []), ...newFiles], 
  }));
};

const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("title", e.target.title?.value || "");
  formData.append("proponent", e.target.proponent?.value || "");
  formData.append("location", e.target.location?.value || "");
  formData.append("type", e.target.type?.value || "");
  formData.append("purpose", e.target.purpose?.value || "");
  formData.append("number_beneficiaries", e.target.number_beneficiaries?.value || "");
  formData.append("number_females", e.target.number_females?.value || "");
  formData.append("dole_outlay", e.target.dole_outlay?.value || "");
  formData.append("mode_of_implementation", selectedUploader);
  formData.append("remarks", e.target.remarks?.value || "");


  // ✅ Append all uploaded files with names and remarks
  Object.keys(uploadedFileData).forEach((docName) => {
    uploadedFileData[docName].forEach((fileObj) => {
      formData.append("files", fileObj);
      formData.append("file_docNames[]", docName);
      formData.append("file_remarks[]", fileRemarks[docName] || "");
    });
  });

  try {
    const res = await axios.post("http://localhost:5000/api/incoming", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    alert("Data submitted successfully!");

    // ✅ Close modal before refresh
    const modalElement = document.getElementById("newProposal");
    let modal = bootstrap.Modal.getInstance(modalElement);
    if (!modal) modal = new bootstrap.Modal(modalElement);
    modal.hide();

    // ✅ Wait for modal to close then reload
    setTimeout(() => {
      navigate("/home");
      window.location.reload();
    }, 500);

  } catch (err) {
    console.error("Error:", err);
    alert("Data submitted successfully!");
  }
};




  const uploadedFiles = {
    'LGU': [
      'Project Evaluation/Appraisal Sheet Annex S-1 (Individual) / Annex S-2 (Group)',
      'GSIS-GPAI list of beneficiaries, if shouldered by DOLE',
      'Certification of no unliquidated cash advance',
      'Letter of Intent Annex Q',
      'Board or Sangguniang Bayan (SB) Resolution authorizing  representative to enter into a MOA with DOLE',
      'Project Proposal indicating equity of at least 20% of total project cost (Annex N-1 for Individual, Annex N-2 for Group)',
      'Certification of List of Beneficiaries',
      'Certification of Non-Coverage of 4Ps/Oath of Undertaking',
      'Local Development Plan or Annual Investment Plan referring to Labor and Employment/Social Services',
      'Cert. of 20% counterpart in case the fund source on LDP/AIP is not directly related to the project',
      'Other documents, if applicable: *Resolution to enter on the Right to Use Agreement, *Right to Use Agreement, *Deed of Usufruct, *Certificate of Registration with the DOLE or the CDA, or the SEC, as the case may be for group projects, *Photos or Program of works and/or Floor Plan of the work area',
      'Beneficiary Profile Form Annex O'

    ],
    'BY-ADMIN': [
      'Letter of Intent', 
      'Appraisal', 
      'Group Proposal(More than 1 here)',
      'Individual Proposal',
      'Photo of Store',
      'Bene Profile Form',
      'ID',	
      'GPAI',
      'Non 4Ps',
      'List of Bene (More than 1 bene)',
      'Validation report',
      'List of PDL/Certification from BJMP',
      'Certificate of Discharge from Prison'

    ],
    'CO-PARTNER': [
      'Project Evaluation/Appraisal Sheet Annex S-1 (Individual) / Annex S-2 (Group)',
      'Certification of no unliquidated cash advance',
      'Letter of Intent Annex Q',
      'Resolution authorizing representative to enter into a MOA with DOLE',
      'MOA between the DOLE RO and the Co-partner Annex R',
      'Project Proposal indicating equity of at least 20% of total project cost (Annex N-1 for Individual, Annex N-2 for Group)',
      'Certificate of Accreditation',
      'Certificate of Non-Coverage of 4Ps',
      'Work and Financial Plan and sources of and details of proponents equity in the project',
      'Sworn affidavit that none of its officers is related to DOLE fund approver',
      'Authenticated Constitution and By-Laws with updated officers and members',
      'Three-year audited financial reports (if applicable)',
      'List/photos of similar completed projects (if any)',
      'Beneficiary Profile Form Annex O2',
      'Profile of Authorized Representative and IDs with 3 specimen signatures',
      'Other applicable documents (e.g. Certificate of Incumbent Office, Spot Map, etc.)'

    ]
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


      {/* <div
        className="btn rounded shadow text-white px-4 py-2 fs-5 my-3 mx-4"
        style={{ backgroundColor: '#FFAF24' }}
        data-bs-toggle="modal"
        data-bs-target="#newProposal"
      >
        Submit Proposal
      </div> */}
            <main className="flex-grow-1 position-relative w-100 px-3 py-4">
        <div className="container-fluid">
          {/* <div className="mb-4 w-100 rounded overflow-hidden" style={{ minHeight: '200px' }}>
            <div
              className="btn rounded shadow text-white"
              style={{ backgroundColor: '#FFAF24' }}
            >
              New Proposal
            </div>

            <img src="src/assets/dole2.png
            " alt="Section Image" className="img-fluid w-100 h-100 object-fit-cover" style={{ objectFit: 'cover', height: '200px' }} />
          </div> */}
          <div className="mb-4 w-100 rounded overflow-hidden position-relative" style={{ minHeight: '200px' }}>
            
            <div
              className="position-absolute top-50 start-50 translate-middle text-center text-white"
              style={{ zIndex: 2 }}
            >
              <div className="fw-bold mb-3" style={{ fontSize: '4rem' }}>
                Welcome to Livelihood Proposal System
              </div>
          <div
            className="btn rounded shadow text-white px-4 py-2 fs-5"
            style={{
              backgroundColor: '#FFAF24',
            }} data-bs-toggle="modal"
          data-bs-target="#newProposal"
          >
            Submit Proposal
          </div>

            </div>

            
            <img
              src="src/assets/dole2.png"
              alt="Section Image"
              className="img-fluid w-100 h-100 object-fit-cover"
              style={{ objectFit: 'cover', height: '200px' }}
            />
          </div>

    
          <div className="row justify-content-center text-center mb-3">
            <div className="col-12">
              <h2 className="fw-bold">DEPARTMENT OF LABOR AND EMPLOYMENT</h2>
            </div>
          </div>

          <div className="row mb-4">
            <div className="col-md-4 mb-3">
              <div className="p-4 h-100 rounded text-center text-white" style={{ backgroundColor: '#000000'}}>
                <i className="bi bi-globe2 fs-2 d-block mb-2"></i>
                 OFFICIAL WEBSITE
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="p-4 h-100 rounded text-center text-white" style={{ backgroundColor: '#000000'}}>
                <i className="bi bi-facebook fs-2 d-block mb-2"></i>
                 OFFICIAL FACEBOOK PAGE
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="p-4 h-100 rounded text-center text-white" style={{ backgroundColor: '#000000'}}>
                <i className="bi bi-briefcase fs-2 d-block mb-2"></i>
               LIVELIHOOD LINK
              </div>
            </div>
          </div>


          <div className="mb-2 w-100 rounded overflow-hidden" style={{ minHeight: '300px' }}>
            <img src="src/assets/dole3.png" alt="Section Image" className="img-fluid w-100 h-100 object-fit-cover" style={{ objectFit: 'cover', height: '400px' }} />
          </div>

          {/* <div className="d-flex justify-content-start align-items-center gap-3 mb-4">
            <div className="rounded-circle bg-white" style={{ width: '32px', height: '32px' }}></div>
          </div> */}
        </div>
      </main>

      <div className="modal fade" id="newProposal" tabIndex="-1" aria-labelledby="newProposalLabel" aria-hidden="true">
        <div className="modal-dialog modal-lg">
          <div className="modal-content" style={{ border: '1px solid #000' }}>
            <div className="modal-header">
              <h5 className="modal-title fw-bold" id="newProposalLabel">Submit Proposal</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>

            <div className="modal-body" style={{ background: '#fff', padding: '2rem' }}>


{/*  form starts  */}
             <form onSubmit={handleSubmit}>

 
          <div className="mb-4">
            <label
              className="form-label"
              style={{
                fontWeight: 700,
                fontSize: '15px',
                lineHeight: '18px',
                color: '#000',
              }}
            >
              Title:
            </label>
            <input
              type="text"
              name="title"
              className="form-control"
              style={{ height: '53px', 
                // background: '#D9D9D9'
               }}
              placeholder="Enter title"
            />
          </div>

    
          <div className="mb-4">
            <label
              className="form-label"
              style={{
                fontWeight: 700,
                fontSize: '15px',
                lineHeight: '18px',
                color: '#000',
              }}
            >
              Proponent:
            </label>
            <input
              type="text"
              name="proponent"
              className="form-control"
              style={{ height: '50px', 
                // background: '#D9D9D9'
               }}
              placeholder="Enter proponent"
            />
          </div>

 
          <div className="mb-4">
            <label
              className="form-label"
              style={{
                fontWeight: 700,
                fontSize: '15px',
                lineHeight: '18px',
                color: '#000',
              }}
            >
              Location:
  </label>
  <select
    name="location"
    className="form-select"
    style={{ height: '54px' }}
    defaultValue=""
  >
    <option value="" disabled>Select location</option>
    <option value="Aklan Field Office">Aklan Field Office</option>
    <option value="Antique Field Office">Antique Field Office</option>
    <option value="Capiz Field Office">Capiz Field Office</option>
    <option value="Guimaras Field Office">Guimaras Field Office</option>
    <option value="Iloilo Field Office">Iloilo Field Office</option>
  </select>
          </div>

     
          <div className="row">
 
            <div className="col-md-6">
              <div className="mb-4">
                <label
                  className="form-label"
                  style={{
                    fontWeight: 700,
                    fontSize: '15px',
                    lineHeight: '18px',
                    color: '#000',
                  }}
                >
                  Type:
                </label>
                <select
                name="type"
                  className="form-select"
                  style={{ height: '61px' }}
                  defaultValue=""
                >
                  <option value="" disabled>Select type</option>
                  <option value="individual">Individual</option>
                  <option value="group">Group</option>
                </select>
              </div>
            </div>

  
            <div className="col-md-6">
              <div className="mb-4">
                <label
                  className="form-label"
                  style={{
                    fontWeight: 700,
                    fontSize: '15px',
                    lineHeight: '18px',
                    color: '#000',
                  }}
                >
                  Purpose:
                </label>
                <select
                name="purpose"
                  className="form-select"
                  style={{ height: '61px' }}
                  defaultValue=""
                >
                  <option value="" disabled>Select purpose</option>
                  <option value="formation">Formation</option>
                  <option value="enhancement">Enhancement</option>
                  <option value="restoration">Restoration</option>
                </select>
              </div>
            </div>
          </div>        

          <div className="row mb-4">
            <div className="col-md-6">
              <label className="form-label fw-bold">No. of Beneficiaries:</label>
              <input
                type="number"
                name="number_beneficiaries"
                className="form-control"
                style={{ height: '61px' }}
                min="0"
                placeholder="Enter number"
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-bold">Number of Females:</label>
              <input
                type="number"
                name="number_females"
                className="form-control"
                style={{ height: '61px' }}
                min="0"
                placeholder="Enter number"
              />
            </div>

          <div className="mt-4 mb-4">
            <label
              className="form-label"
              style={{
                fontWeight: 700,
                fontSize: '15px',
                lineHeight: '18px',
                color: '#000',
              }}
            >
              DOLE Outlay:
            </label>
            <div className="input-group" style={{ height: '54px' }}>
              <span className="input-group-text" style={{ backgroundColor: '#fff' }}>₱</span>
             <input
  type="text"
  name="dole_outlay"
  className="form-control"
  placeholder="10,000.00"
  value={doleOutlay}
  onChange={(e) => {
    // Remove non-numeric except dot
    const numericValue = e.target.value.replace(/[^0-9]/g, ""); 

    // Format with commas for display
    const formatted = numericValue.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

    setDoleOutlay(formatted);
  }}
/>
            </div>
          </div>

          </div>



            <label className="fw-semibold mb-1" style={{ fontSize: '20px' }}>
              Mode of Implementation:
            </label>
            <div className="d-flex gap-2 mb-4">
              {['LGU', 'By_Admin', 'Co_Partner'].map((label) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setSelectedUploader(label)}
                  style={{
                    width: '180.24px',
                    height: '54px',
                    border: 'none',
                    fontSize: '15px',
                    lineHeight: '18px',
                    color: '#000',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    filter: 'drop-shadow(0px 4px 4px rgba(0, 0, 0, 0.25))',
                    backgroundColor: selectedUploader === label ? '#FFD580' : '#fff'
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            {selectedUploader && (
  optionalMode ? (
    <div className="mb-4">
      <div className="fw-semibold mb-2" style={{ fontSize: '13px' }}>
        Sample Document
      </div>

      <div className="d-flex align-items-start justify-content-start gap-4">
        {/* File input */}
        <div style={{ width: '50%' }}>
          <input
            type="file"
            multiple
            className="form-control form-control-sm"
            style={{ height: '50px', padding: '16px' }}
            onChange={(e) => handleFileChange(e, "Sample Document")}
          />

          {/* Display uploaded file names */}
          {uploadedFileData["Sample Document"]?.map((file, i) => (
            <div key={i} className="text-muted mt-1" style={{ fontSize: '13px' }}>
              📎 {file.name}
            </div>
          ))}
        </div>

        {/* Remarks input */}
        {/* <input
          type="text"
          name="remarks"
          className="form-control form-control-sm"
          placeholder="Enter remarks"
          style={{ width: '50%', height: '50px', padding: '16px' }}
          value={fileRemarks["Sample Document"] || ''}
          onChange={(e) => handleRemarkChange(e, "Sample Document")}
        /> */}
      </div>
    </div>
  ) : (
    uploadedFiles[selectedUploader]?.map((docName, index) => (
      <div key={index} className="mb-4">
        <div className="fw-semibold mb-2" style={{ fontSize: '13px' }}>{docName}</div>

        <div className="d-flex align-items-start justify-content-start gap-4">
          {/* File input + display uploaded file names */}
          <div style={{ width: '50%' }}>
            <input
              type="file"
              multiple
              className="form-control form-control-sm"
              style={{ height: '50px', padding: '16px' }}
              onChange={(e) => handleFileChange(e, docName)}
            />

            {uploadedFileData[docName]?.map((file, i) => (
              <div key={i} className="text-muted mt-1" style={{ fontSize: '13px' }}>
                📎 {file.name}
              </div>
            ))}
          </div>

          {/* Remarks input */}
          <input
            type="text"
            className="form-control form-control-sm"
            placeholder="Enter remarks"
            style={{ width: '50%', height: '50px', padding: '16px' }}
            value={fileRemarks[docName] || ''}
            onChange={(e) => handleRemarkChange(e, docName)}
          />
        </div>
      </div>
    ))
  )
)}


    
{/* {selectedUploader && uploadedFiles[selectedUploader] && uploadedFiles[selectedUploader].map((docName, index) => (
  <div key={index} className="mb-4">
    <div className="fw-semibold mb-2" style={{ fontSize: '13px' }}>{docName}</div>

    <div className="d-flex align-items-start justify-content-start gap-4">
      {/* File input + display uploaded file names */}
      {/* <div style={{ width: '50%' }}>
        <input
          type="file"
          multiple
          className="form-control form-control-sm"
          style={{ height: '50px', padding: '16px' }}
          onChange={(e) => handleFileChange(e, docName)}
        /> */}
        
        {/* Display uploaded file names */}
        {/* {uploadedFileData[docName]?.map((file, i) => (
          <div key={i} className="text-muted mt-1" style={{ fontSize: '13px' }}>
            📎 {file.name}
          </div>
        ))}
      </div> */}

      {/* Remarks input */}
      {/* <input
        type="text"
        className="form-control form-control-sm"
        placeholder="Enter remarks"
        style={{ width: '50%', height: '50px', padding: '16px' }}
        value={fileRemarks[docName] || ''}
        onChange={(e) => handleRemarkChange(e, docName)}
      />
    </div>
  </div> */}



             
                <div className="mb-4">
                  <label className="form-label fw-bold" style={{ fontSize: '15px', color: '#000' }}>
                    Remarks:
                  </label>
                  <textarea
                  name='remarks'
                    className="form-control"
                    style={{ height: '93px' }}
                    placeholder="Enter remarks here"
                  />
                </div>

                <div className="modal-footer">
              <button type="submit" className="btn btn-primary">Submit</button>
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
            </div>
              </form>
            </div>

            
          </div>
        </div>
      </div>

      <footer className="text-white py-3 text-center mt-auto" style={{ backgroundColor: '#000000' }}>
        © 2025 Livelihood System
      </footer>
    </div>
  );
}

export default Home;
