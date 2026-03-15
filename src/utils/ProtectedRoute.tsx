import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../Hooks/useAuth";
import { CircularProgress, Box } from "@mui/material";

export default function ProtectedRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <Box
        sx={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  // ❌ No autenticado
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const isPassengerRoute = location.pathname.startsWith("/passenger");
  const isDriverRoute = location.pathname.startsWith("/driver");

  // 🚫 Passenger intentando entrar a driver
  if (user.role === "passenger" && isDriverRoute) {
    return <Navigate to="/passenger" replace />;
  }

  // 🚫 Driver intentando entrar a passenger
  if (user.role === "driver" && isPassengerRoute) {
    return <Navigate to="/driver" replace />;
  }

  return <Outlet />;
}
