import { Link } from "react-router-dom";
import "../App.css";

export default function Landing() {
  return (
    <div className="auth-container">
      <div className="auth-form" style={{ textAlign: "center" }}>
        <h1>Welcome to MERN Auth App</h1>
        <p style={{ color: "#666", marginBottom: "30px" }}>
          Secure Authentication with MySQL, Express, React, and Node.
        </p>

        <div style={{ display: "flex", gap: "15px", justifyContent: "center" }}>
          <Link to="/login" className="btn-link">
            Login
          </Link>
          <Link to="/signup" className="btn-link btn-secondary">
            Signup
          </Link>
        </div>
      </div>
    </div>
  );
}
