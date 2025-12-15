import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

function IncomingDetail() {
  const { control_no } = useParams(); // ✅ gamita lang ang control_no
  const [proposal, setProposal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/incoming/${control_no}`)
      .then(res => {
        setProposal(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching proposal:", err);
        setLoading(false);
      });
  }, [control_no]); // ✅ depend sa control_no

  if (loading) return <p>Loading proposal details...</p>;
  if (!proposal) return <p>Proposal not found.</p>;

  return (
    <div className="container mt-4">
      <h3>Proposal Detail</h3>
      <hr />
      <p><strong>Control Number:</strong> {proposal.control_no}</p>
      <p><strong>Date:</strong> {proposal.date ? new Date(proposal.date).toLocaleDateString() : "N/A"}</p>
      <p><strong>Title:</strong> {proposal.title}</p>
      <p><strong>Proponent:</strong> {proposal.proponent}</p>
      <p><strong>Location:</strong> {proposal.location}</p>
      <p><strong>Type:</strong> {proposal.type}</p>
      <p><strong>Purpose:</strong> {proposal.purpose}</p>
      <p><strong>Number of Beneficiaries:</strong> {proposal.number_beneficiaries}</p>
      <p><strong>Number of Females:</strong> {proposal.number_females}</p>
      <p><strong>Dole Outlay:</strong> {proposal.dole_outlay}</p>
      <p><strong>Mode of Implementation:</strong> {proposal.mode_of_implementation}</p>
      <p><strong>Remarks:</strong> {proposal.remarks || "N/A"}</p>
    </div>
  );
}

export default IncomingDetail;
