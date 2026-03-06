// src/layout/AdminLayout.jsx
import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Stack,
  Box,
} from "@mui/material";
import logo from "../assets/cfk.jpg"; // adjust path/name

function AdminLayout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("cfk_token");
    localStorage.removeItem("cfk_user");
    navigate("/");
  };

  const isLoggedIn = !!localStorage.getItem("cfk_token");

  return (
    <>
      <AppBar position="static" color="primary">
        <Toolbar>
          <Box sx={{ display: "flex", alignItems: "center", mr: 2 }}>
            <img
              src={logo}
              alt="CFK"
              style={{ height: 32, marginRight: 8 }}
            />
          </Box>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            CFK Badminton Academy System
          </Typography>
          <Stack direction="row" spacing={1}>
            <Button
              color="inherit"
              component={Link}
              to="/"
              disabled={location.pathname === "/"}
            >
              Login
            </Button>
            {isLoggedIn && (
              <>
                <Button color="inherit" component={Link} to="/dashboard">
                  Dashboard
                </Button>
                <Button color="inherit" component={Link} to="/players">
                  Players
                </Button>
                <Button color="inherit" component={Link} to="/programs">
                  Programs
                </Button>
                <Button color="inherit" component={Link} to="/sessions">
                  Sessions
                </Button>
                <Button color="inherit" component={Link} to="/bookings">
                  Bookings
                </Button>
                <Button color="inherit" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            )}
          </Stack>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 3, mb: 4 }}>{children}</Container>
    </>
  );
}

export default AdminLayout;
