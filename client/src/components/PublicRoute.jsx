import { Navigate, Outlet } from "react-router-dom";

const PublicRoute = () => {
  const token = localStorage.getItem("token");

  // If user is already logged in, send them to Home
  // If not, let them see the public page (Login/Signup)
  return token ? <Navigate to="/home" /> : <Outlet />;
};

export default PublicRoute;
