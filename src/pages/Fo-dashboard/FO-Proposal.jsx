import React, { useState } from "react";
import axios from "axios";

function ProposalForm() {
  const [formData, setFormData] = useState({
    title: "",
    proponent: "",
    location: "",
    type: "",
    purpose: "",
    number_beneficiaries: 0,
    number_females: 0,
    dole_outlay: "",
    remarks: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/proposals", formData, {
        withCredentials: true, // kung naga gamit ka JWT/session
      });
      alert("Proposal submitted successfully!");
    } catch (err) {
      console.error(err);
      alert("Error submitting proposal");
    }
  };

  return (
    <div className="container mt-4">
      <h4 className="mb-3">Submit Proposal</h4>

      <form onSubmit={handleSubmit}>
        {/* Title */}
        <div className="mb-4">
          <label className="form-label fw-bold">Title:</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            className="form-control"
            placeholder="Enter title"
            onChange={handleChange}
          />
        </div>

        {/* Proponent */}
        <div className="mb-4">
          <label className="form-label fw-bold">Proponent:</label>
          <input
            type="text"
            name="proponent"
            value={formData.proponent}
            className="form-control"
            placeholder="Enter proponent"
            onChange={handleChange}
          />
        </div>

        {/* Location */}
        <div className="mb-4">
          <label className="form-label fw-bold">Location:</label>
          <select
            name="location"
            value={formData.location}
            className="form-select"
            onChange={handleChange}
          >
            <option value="">Select location</option>
            <option value="Aklan Field Office">Aklan Field Office</option>
            <option value="Antique Field Office">Antique Field Office</option>
            <option value="Capiz Field Office">Capiz Field Office</option>
            <option value="Guimaras Field Office">Guimaras Field Office</option>
            <option value="Iloilo Field Office">Iloilo Field Office</option>
          </select>
        </div>

        {/* Type & Purpose */}
        <div className="row">
          <div className="col-md-6 mb-4">
            <label className="form-label fw-bold">Type:</label>
            <select
              name="type"
              value={formData.type}
              className="form-select"
              onChange={handleChange}
            >
              <option value="">Select type</option>
              <option value="individual">Individual</option>
              <option value="group">Group</option>
            </select>
          </div>
          <div className="col-md-6 mb-4">
            <label className="form-label fw-bold">Purpose:</label>
            <select
              name="purpose"
              value={formData.purpose}
              className="form-select"
              onChange={handleChange}
            >
              <option value="">Select purpose</option>
              <option value="formation">Formation</option>
              <option value="enhancement">Enhancement</option>
              <option value="restoration">Restoration</option>
            </select>
          </div>
        </div>

        {/* Numbers */}
        <div className="row mb-4">
          <div className="col-md-6">
            <label className="form-label fw-bold">No. of Beneficiaries:</label>
            <input
              type="number"
              name="number_beneficiaries"
              value={formData.number_beneficiaries}
              className="form-control"
              min="0"
              onChange={handleChange}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-bold">Number of Females:</label>
            <input
              type="number"
              name="number_females"
              value={formData.number_females}
              className="form-control"
              min="0"
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Dole Outlay */}
        <div className="mb-4">
          <label className="form-label fw-bold">DOLE Outlay:</label>
          <input
            type="text"
            name="dole_outlay"
            value={formData.dole_outlay}
            className="form-control"
            placeholder="10,000.00"
            onChange={handleChange}
          />
        </div>

        {/* Remarks */}
        <div className="mb-4">
          <label className="form-label fw-bold">Remarks:</label>
          <textarea
            name="remarks"
            value={formData.remarks}
            className="form-control"
            placeholder="Enter remarks here"
            onChange={handleChange}
          />
        </div>

        {/* Buttons */}
        <div className="modal-footer">
          <button type="submit" className="btn btn-primary">Submit</button>
          <button type="reset" className="btn btn-secondary">Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default ProposalForm;
