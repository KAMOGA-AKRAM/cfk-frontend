import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Typography,
  Paper,
  TextField,
  Button,
  Stack,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Box,
} from "@mui/material";

const API_URL = "http://localhost:5000/api";

function PublicBookingPage() {
  const [courts, setCourts] = useState([]);
  const [form, setForm] = useState({
    court_id: "",
    date: "",
    start_time: "",
    end_time: "",
    name: "",
    phone: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadCourts = async () => {
    try {
      const res = await axios.get(`${API_URL}/courts`);
      setCourts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadCourts();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    const { court_id, date, start_time, end_time, name, phone } = form;
    if (!court_id || !date || !start_time || !end_time || !name || !phone) {
      setError("All fields are required");
      return;
    }

    // For now, just simulate a request; later you can POST to /bookings or /public-bookings
    setMessage(
      "Booking request received. CFK staff will confirm your slot and send payment details."
    );
    setForm({
      court_id: "",
      date: "",
      start_time: "",
      end_time: "",
      name: "",
      phone: "",
    });
  };

  return (
    <Box sx={{ maxWidth: 800, mx: "auto" }}>
      <Typography variant="h5" gutterBottom>
        CFK Public Court Booking
      </Typography>

      <Typography variant="body2" sx={{ mb: 2 }}>
        Use this form to request a court booking at CFK Badminton Academy
        (Mawanda Road). After submission, CFK staff will confirm availability
        and share Flutterwave payment details via WhatsApp or SMS.
      </Typography>
      <Typography variant="body2" sx={{ mb: 2 }}>
        Typical training hours: Mon–Sun, 7:00–22:00. Sunday Series and
        special events may affect availability.
      </Typography>
      <Typography variant="body2" sx={{ mb: 2 }}>
        For urgent bookings, contact: +256 709 729814 or email:
        cfkbadacademy@gmail.com
      </Typography>

      <Paper sx={{ p: 2, mb: 3 }}>
        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <Stack direction="row" spacing={2} flexWrap="wrap">
              <FormControl size="small" sx={{ minWidth: 180 }}>
                <InputLabel id="court-label">Court</InputLabel>
                <Select
                  labelId="court-label"
                  label="Court"
                  name="court_id"
                  value={form.court_id}
                  onChange={handleChange}
                >
                  {courts.map((c) => (
                    <MenuItem key={c.id} value={c.id}>
                      {c.name} ({c.location})
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <TextField
                name="date"
                label="Date"
                type="date"
                size="small"
                InputLabelProps={{ shrink: true }}
                value={form.date}
                onChange={handleChange}
              />
              <TextField
                name="start_time"
                label="Start"
                type="time"
                size="small"
                InputLabelProps={{ shrink: true }}
                value={form.start_time}
                onChange={handleChange}
              />
              <TextField
                name="end_time"
                label="End"
                type="time"
                size="small"
                InputLabelProps={{ shrink: true }}
                value={form.end_time}
                onChange={handleChange}
              />
            </Stack>
            <Stack direction="row" spacing={2} flexWrap="wrap">
              <TextField
                label="Your name"
                name="name"
                size="small"
                value={form.name}
                onChange={handleChange}
              />
              <TextField
                label="Phone"
                name="phone"
                size="small"
                value={form.phone}
                onChange={handleChange}
              />
            </Stack>
            {error && (
              <Typography color="error" variant="body2">
                {error}
              </Typography>
            )}
            {message && (
              <Typography color="success.main" variant="body2">
                {message}
              </Typography>
            )}
            <Button type="submit" variant="contained">
              Submit Booking Request
            </Button>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
}

export default PublicBookingPage;
