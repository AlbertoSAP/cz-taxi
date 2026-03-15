import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  Box,
  Divider,
  ListItemIcon,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import LogoutIcon from "@mui/icons-material/Logout";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { Outlet, useNavigate } from "react-router-dom";
import DriverChats from "../driver/DriverChats";
import { useAuth } from "../Hooks/useAuth";

const DriverNavbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    handleCloseUserMenu();
    await logout();
    navigate("/login");
  };

  const displayName =
    user?.displayName || user?.email?.split("@")[0] || "Driver";

  return (
    <>
      <AppBar
        position="static"
        elevation={0}
        sx={{
          backdropFilter: "blur(12px)",
          background: "rgba(20,20,30,0.7)",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <Toolbar>
          <IconButton edge="start" color="inherit">
            <MenuIcon />
          </IconButton>

          <Typography sx={{ flexGrow: 1, fontWeight: 700 }}>
            Driver Dashboard
          </Typography>

          <Box>
            <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
              <Avatar
                src={user?.photoURL || undefined}
                sx={{
                  background: "linear-gradient(45deg, #FF6A00, #FFD54F)",
                }}
              >
                {!user?.photoURL && displayName[0].toUpperCase()}
              </Avatar>
            </IconButton>

            <Menu
              anchorEl={anchorEl}
              open={open}
              onClose={handleCloseUserMenu}
              PaperProps={{
                sx: {
                  mt: 1.5,
                  backdropFilter: "blur(20px)",
                  background: "rgba(30,30,40,0.9)",
                  border: "1px solid rgba(255,255,255,0.08)",
                },
              }}
            >
              <MenuItem disabled>
                <ListItemIcon>
                  <AccountCircleIcon fontSize="small" />
                </ListItemIcon>
                {displayName}
              </MenuItem>

              <Divider />

              <MenuItem onClick={handleLogout}>
                <ListItemIcon>
                  <LogoutIcon fontSize="small" />
                </ListItemIcon>
                Logout
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      <Box
        sx={{
          background: "rgba(4, 4, 78, 0.5)",
          minHeight: "calc(100vh - 64px)",
        }}
      >
        <Outlet />
        {user && user.uid && <DriverChats driverId={user.uid} />}
      </Box>
    </>
  );
};

export default DriverNavbar;
