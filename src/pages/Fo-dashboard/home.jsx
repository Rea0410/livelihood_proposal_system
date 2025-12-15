import React from "react";
import ProposalForm from "./FO-Proposal"; 

function Home() {
  return (
    <div className="container-fluid">
      {/* Welcome Section */}
      <div
        className="mb-4 w-100 rounded overflow-hidden position-relative"
        style={{ minHeight: "200px" }}
      >
        <div
          className="position-absolute top-50 start-50 translate-middle text-center text-white"
          style={{ zIndex: 2 }}
        >
          <div className="fw-bold mb-3" style={{ fontSize: "3rem" }}>
            Welcome to Livelihood Proposal System
          </div>
          <div
            className="btn rounded shadow text-white px-4 py-2 fs-5"
            style={{ backgroundColor: "#FFAF24" }}
            data-bs-toggle="modal"
            data-bs-target="#newProposal"
          >
            Submit Proposal
          </div>
        </div>
        <img
          src="/src/assets/dole2.png"
          alt="Banner"
          className="img-fluid w-100 h-100"
          style={{ objectFit: "cover", height: "200px" }}
        />
      </div>

      {/* 3 Boxes */}
      <div className="row mb-4">
        <div className="col-md-4 mb-3">
          <div
            className="p-4 h-100 rounded text-center text-white"
            style={{ backgroundColor: "#000000" }}
          >
            <i className="bi bi-globe2 fs-2 d-block mb-2"></i>
            OFFICIAL WEBSITE
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div
            className="p-4 h-100 rounded text-center text-white"
            style={{ backgroundColor: "#000000" }}
          >
            <i className="bi bi-facebook fs-2 d-block mb-2"></i>
            OFFICIAL FACEBOOK PAGE
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div
            className="p-4 h-100 rounded text-center text-white"
            style={{ backgroundColor: "#000000" }}
          >
            <i className="bi bi-briefcase fs-2 d-block mb-2"></i>
            LIVELIHOOD LINK
          </div>
        </div>
      </div>

      {/* Big Image */}
      <div className="mb-2 w-100 rounded overflow-hidden">
        <img
          src="/src/assets/dole3.png"
          alt="Section"
          className="img-fluid w-100"
          style={{ objectFit: "cover", height: "400px" }}
        />
      </div>

      {/* Proposal Modal */}
      <div
        className="modal fade"
        id="newProposal"
        tabIndex="-1"
        aria-labelledby="newProposalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="newProposalLabel">
                Submit Proposal
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <ProposalForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
