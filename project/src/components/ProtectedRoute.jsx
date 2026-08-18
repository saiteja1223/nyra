import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  console.log(isLoggedIn ,"isLoggedIn")

  return isLoggedIn ? <Outlet /> : <Navigate to="/admin" replace />;
};

export default ProtectedRoute;