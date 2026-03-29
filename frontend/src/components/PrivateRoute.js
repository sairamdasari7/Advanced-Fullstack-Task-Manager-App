import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children, role }) {
  const token = localStorage.getItem("token");

  if (!token) return <Navigate to="/" />;

  const payload = JSON.parse(atob(token.split(".")[1]));

  if (role && payload.role !== role) {
    return <Navigate to="/dashboard" />;
  }

  return children;
}