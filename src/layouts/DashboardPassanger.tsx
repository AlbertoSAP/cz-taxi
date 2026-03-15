import React, { useState } from "react";
import { Drawer, List, ListItemText, ListItemButton } from "@mui/material";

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
import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../Hooks/useAuth";

const PassengerNavbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const openUserMenu = Boolean(anchorEl);

  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleDrawerOpen = () => {
    setDrawerOpen(true);
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
  };

  const handleCloseUserMenu = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    handleCloseUserMenu();
    await logout();
    navigate("/login");
  };

  const displayName = user?.displayName || user?.email?.split("@")[0] || "User";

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
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={handleDrawerOpen}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography sx={{ flexGrow: 1, fontWeight: 700 }}>
            Passenger Dashboard
          </Typography>
          <Box>
            <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
              <Avatar
                src={user?.photoURL || undefined}
                sx={{ background: "linear-gradient(45deg, #7C4DFF, #00E5FF)" }}
              >
                {!user?.photoURL && displayName[0].toUpperCase()}
              </Avatar>
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={openUserMenu}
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
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={handleDrawerClose}
        sx={{
          "& .MuiDrawer-paper": {
            width: 260,
            background: "linear-gradient(135deg, #23243a 60%, #2d2e4a 100%)",
            color: "#fff",
            borderRight: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
            padding: "0",
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            px: 2,
            py: 2,
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <DirectionsCarIcon sx={{ fontSize: 32, mr: 1, color: "#00E5FF" }} />
          <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: 1 }}>
            CZ Taxi
          </Typography>
        </Box>
        <List sx={{ mt: 2 }}>
          <ListItemButton onClick={handleDrawerClose} sx={{ py: 1.5 }}>
            <HomeIcon sx={{ mr: 2, color: "#7C4DFF" }} />
            <ListItemText primary="Inicio" />
          </ListItemButton>
          <ListItemButton onClick={handleDrawerClose} sx={{ py: 1.5 }}>
            <PersonIcon sx={{ mr: 2, color: "#00E5FF" }} />
            <ListItemText primary="Perfil" />
          </ListItemButton>
          <ListItemButton onClick={handleDrawerClose} sx={{ py: 1.5 }}>
            <DirectionsCarIcon sx={{ mr: 2, color: "#FFD600" }} />
            <ListItemText primary="Viajes" />
          </ListItemButton>
        </List>
      </Drawer>
      <Outlet />
    </>
  );
};

export default PassengerNavbar;
