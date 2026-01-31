import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

const Home = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div
      className="auth-container"
      style={{ alignItems: "flex-start", paddingTop: "50px" }}
    >
      <div className="auth-form" style={{ maxWidth: "600px" }}>
        <h1>Dashboard</h1>
        <p>Welcome! You have successfully logged in.</p>

        <button
          onClick={handleLogout}
          style={{ marginTop: "30px", background: "#dc3545" }} // Red color for logout
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Home;
