import "@fontsource/poppins";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "animate.css";
import "animate.css/animate.min.css";


const Login = () => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);
  const [values, setValues] = useState({ username: "", password: "" });


  
const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      "http://localhost:5000/api/login", // ✅ correct endpoint
      values,
      {
        withCredentials: true,
        headers: { "Content-Type": "application/json" },
      }
    );

    const data = response.data;

    // Optional: save token if backend provides it
    if (data.token) {
      localStorage.setItem("token", data.token);
    }

    // Role-based redirect
    if (data.role === "field_office") {
      navigate(`/dashboard/field/${data.office}`);
    } else if (data.role === "regional_office") {
      navigate(`/dashboard/regional/${data.region}`);
    } else if (data.role === "admin") {
      navigate("/dashboard/admin");
    } else {
      alert("Unknown role");
    }
  } catch (error) {
    console.error("Login error:", error);
    const msg =
      error?.response?.data?.message ||
      error?.response?.data?.Error ||
      "Unable to login. Please try again.";
    alert("Login failed! " + msg);
  }
};



  return (
    <div
      style={{
        backgroundColor: "#e8f1f6",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        width: "100%",
        position: "fixed",
      }}
      className="d-flex justify-content-center align-items-center"
    >
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div
          className="card shadow-sm p-4"
          style={{
            width: "25rem",
            background: "#005691",
            borderRadius: "10px",
          }}
        >
          {/* Logo Section */}
          <div className="d-flex justify-content-center align-items-center mb-3">
            <img src="Images/15.png" alt="Logo 1" style={{ height: "70px" }} />
            <img src="Images/14.png" alt="Logo 2" style={{ height: "70px" }} />
          </div>

          <h6 className="text-center text-white pb-3">Welcome back!</h6>
          <h3 className="text-center text-white mb-3">Login</h3>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Username"
              className="form-control mb-3"
              value={values.username}
              onChange={(e) =>
                setValues({ ...values, username: e.target.value })
              }
              required
              style={{
                padding: "10px",
                border: "2px solid white",
                backgroundColor: "white",
                borderRadius: "5px",
              }}
            />

            <input
              type="password"
              placeholder="Password"
              className="form-control mb-3"
              value={values.password}
              onChange={(e) =>
                setValues({ ...values, password: e.target.value })
              }
              required
              style={{
                padding: "10px",
                border: "2px solid white",
                backgroundColor: "white",
                borderRadius: "5px",
              }}
            />

            <button
              type="submit"
              className="btn w-100 mt-2 mb-3"
              style={{
                background: "#e8f1f6",
                color: "#005691",
                fontWeight: isHovered ? "bold" : "normal",
                padding: "10px",
                borderRadius: "5px",
                transition: "0.3s",
              }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
