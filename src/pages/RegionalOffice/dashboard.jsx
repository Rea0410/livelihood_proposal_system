import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import axios from "axios";

function RegionalOfficeDashboard() {
  const location = useLocation();
  const [proposals, setProposals] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/proposals")
      .then((res) => setProposals(res.data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    const fetchTotal = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/dashboard/total-formation"
        );
        setTotalFormation(res.data.total);
      } catch (err) {
        console.error("Error fetching total formation:", err);
      }
    };
    fetchTotal();
  }, []);

//   useEffect(() => {
//   axios.get("http://localhost:5000/api/count/group-projects")
//     .then(res => setTotalGroupProjects(res.data.totalGroupProjects))
//     .catch(err => console.error(err));
// }, []);


  //total no. of group project
  const totalGroupProjects = proposals.filter(
    (p) => p.type === "group project"
  ).length;

  // ✅ Total proposals nga may purpose = "formation"
  const totalFormation = proposals.filter(
    (p) => p.purpose === "formation"
  ).length;

  // total of females
  const totalFemales = proposals.reduce(
    (sum, p) => sum + (p.number_females || 0),
    0
  );

  // ✅ Total beneficiaries
  const totalBeneficiaries = proposals.reduce(
    (sum, p) => sum + (p.number_beneficiaries || 0),
    0
  );

  // Total number of proposals

  const proposalsPerOffice = proposals.reduce((acc, p) => {
    acc[p.location] = (acc[p.location] || 0) + 1;
    return acc;
  }, {});

  const activeTabStyle = {
    borderBottom: "1px solid #000",
    // fontWeight: 'bold',
  };

  const chartData = [
    { name: "Brgy 1", amount: 15000 },
    { name: "Brgy 2", amount: 12000 },
    { name: "Brgy 3", amount: 18000 },
    { name: "Brgy 4", amount: 10000 },
    { name: "Brgy 5", amount: 10000 },
    { name: "Brgy 6", amount: 10000 },
  ];

  const [totalOutlay, setTotalOutlay] = useState(0);
  const [showInput, setShowInput] = useState(false);
  const [newBudget, setNewBudget] = useState("");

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
            <img
              src="/src/assets/dole.png"
              alt="Center Logo"
              style={{ height: "50px" }}
            />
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
                    className={`nav-link text-dark react-nav-link ${
                      location.pathname === path ? "active" : ""
                    }`}
                  >
                    {path.replace("/", "").toUpperCase()}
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

      <div className="mt-4 ms-3 me-4">
        <div className="row g-4">
          {/* Card 1 */}
          <div className="col-md-2">
            <div
              className="card bg-white text-dark h-100"
              style={{
                border: "none",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.06)",
              }}
            >
              <div className="card-body text-center d-flex flex-column justify-content-center">
                <h6 className="card-title fw-semibold">
                  Total No. of Beneficiaries
                </h6>
                <h4 className="card-text display-6 fw-bold">
                  {totalBeneficiaries}
                </h4>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-md-2">
            <div
              className="card bg-white text-dark h-100"
              style={{
                border: "none",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.06)",
              }}
            >
              <div className="card-body text-center d-flex flex-column justify-content-center">
                <h6 className="card-title fw-semibold">No. of Females</h6>
                <h4 className="card-text display-6 fw-bold">{totalFemales}</h4>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="col-md-2">
            <div
              className="card bg-white text-dark h-100"
              style={{
                border: "none",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.06)",
              }}
            >
              <div className="card-body text-center d-flex flex-column justify-content-center">
                <h6 className="card-title fw-semibold">
                  Total no. of proposals
                </h6>
                <h4 className="card-text display-6 fw-bold">
                  {proposals.length}
                </h4>
              </div>
            </div>
          </div>

          {/* Card 4 */}
          <div className="col-md-2">
            <div
              className="card bg-white text-dark h-100"
              style={{
                border: "none",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.06)",
              }}
            >
              <div className="card-body text-center d-flex flex-column justify-content-center">
                <h6 className="card-title fw-semibold">
                  Total no. of formation
                </h6>
                <h4 className="card-text display-6 fw-bold">
                  {totalFormation}
                </h4>
              </div>
            </div>
          </div>

          {/* Card 4 */}
          <div className="col-md-2">
            <div
              className="card bg-white text-dark h-100"
              style={{
                border: "none",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.06)",
              }}
            >
              <div className="card-body text-center d-flex flex-column justify-content-center">
                <h6 className="card-title fw-semibold">
                  Total no. of group projects
                </h6>
                <h4 className="card-text display-6 fw-bold">
                  {totalFormation}
                </h4>
              </div>
            </div>
          </div>

          {/* Card 5: Total Outlay with Add Budget */}
          <div className="col-md-2">
            <div
              className="card bg-white text-dark h-100"
              style={{
                border: "none",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.06)",
              }}
            >
              <div className="card-body text-center d-flex flex-column justify-content-center">
                <h6 className="card-title fw-semibold">
                  Total Remaining Outlay
                </h6>
                <h4 className="card-text display-6 fw-bold">
                  ₱{totalOutlay.toLocaleString()}
                </h4>

              </div>
            </div>
          </div>

        </div>
      </div>

     
    </div>
  );
}

export default RegionalOfficeDashboard;
