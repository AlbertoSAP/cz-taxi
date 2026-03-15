import { createBrowserRouter } from "react-router-dom";
import DashboardDriver from "./layouts/DashboardDriver";
import Login from "./auth/Login";
import PublicDashboard from "./layouts/PublicDashboard";
import DashboardPassenger from "./layouts/DashboardPassanger";
import Register from "./auth/Register";
import ProtectedRoute from "./utils/ProtectedRoute";
import Index from "./passanger/Index";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <PublicDashboard />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },

  // 🔐 PROTECTED ROUTES WRAPPER
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/passenger",
        element: <DashboardPassenger />,
        children: [
          { index: true, element: <Index /> },
          {
            path: "users",
            element: <>Hi!</>,
          },
        ],
      },
      {
        path: "/driver",
        element: <DashboardDriver />,
        children: [
          { index: true, element: <>Welcome to your dashboard! [driver]</> },
          { path: "users", element: <>Hi!</> },
        ],
      },
    ],
  },
]);
