import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Stack,
} from "@mui/material";

function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "admin@cfk.local",
    password: "admin123",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await api.post("/auth/login", form);
      const { token, user } = res.data;
      localStorage.setItem("cfk_token", token);
      localStorage.setItem("cfk_user", JSON.stringify(user));
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      setError("Login failed. Check email/password.");
    }
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
      <Paper sx={{ p: 4, width: 380 }}>
        <Typography variant="h6" gutterBottom>
          CFK Admin / Coach Login
        </Typography>
        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField
              label="Email"
              name="email"
              type="email"
              size="small"
              value={form.email}
              onChange={handleChange}
              fullWidth
            />
            <TextField
              label="Password"
              name="password"
              type="password"
              size="small"
              value={form.password}
              onChange={handleChange}
              fullWidth
            />
            {error && (
              <Typography color="error" variant="body2">
                {error}
              </Typography>
            )}
            <Button type="submit" variant="contained" fullWidth>
              Login
            </Button>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
}

export default LoginPage;
