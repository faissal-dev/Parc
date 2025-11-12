import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = ({ allowedRoles = [] }) => {
  const userRole = parseInt(localStorage.getItem("role"), 10);
  console.log("Rôle récupéré:", userRole, "Roles autorisés:", allowedRoles);

  return allowedRoles.includes(userRole) ? <Outlet /> : <Navigate to="/" />;
};

export default PrivateRoute;
