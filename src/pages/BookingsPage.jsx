import React, { useEffect, useState } from "react";
import { api } from "../api";
import {
  Typography,
  Paper,
  Button,
  Stack,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [players, setPlayers] = useState([]);
  const [sessions, setSessions] = useState([]);

  const [createForm, setCreateForm] = useState({
    player_id: "",
    session_id: "",
    status: "pending",
  });

  const [editingBooking, setEditingBooking] = useState(null);
  const [editForm, setEditForm] = useState({
    player_id: "",
    session_id: "",
    status: "pending",
  });

  const [deleteId, setDeleteId] = useState(null);
  const [error, setError] = useState("");

  // filters
  const [statusFilter, setStatusFilter] = useState("");
  const [playerFilter, setPlayerFilter] = useState("");

  const loadData = async () => {
    try {
      const [bookingsRes, playersRes, sessionsRes] = await Promise.all([
        api.get("/bookings"),
        api.get("/players"),
        api.get("/sessions"),
      ]);
      setBookings(bookingsRes.data);
      setPlayers(playersRes.data);
      setSessions(sessionsRes.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load bookings");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateChange = (e) => {
    setCreateForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const { player_id, session_id } = createForm;
    if (!player_id || !session_id) {
      setError("Player and session are required");
      return;
    }

    try {
      const res = await api.post("/bookings", createForm);
      setBookings((prev) => [...prev, res.data]);
      setCreateForm({ player_id: "", session_id: "", status: "pending" });
    } catch (err) {
      console.error(err);
      setError("Failed to create booking");
    }
  };

  const openEdit = (booking) => {
    setEditingBooking(booking);
    setEditForm({
      player_id: booking.player_id || "",
      session_id: booking.session_id || "",
      status: booking.status || "pending",
    });
  };

  const handleEditChange = (e) => {
    setEditForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleEditSave = async () => {
    if (!editingBooking) return;
    setError("");

    const { player_id, session_id } = editForm;
    if (!player_id || !session_id) {
      setError("Player and session are required");
      return;
    }

    try {
      const res = await api.put(`/bookings/${editingBooking.id}`, editForm);
      setBookings((prev) =>
        prev.map((b) => (b.id === editingBooking.id ? res.data : b))
      );
      setEditingBooking(null);
    } catch (err) {
      console.error(err);
      setError("Failed to update booking");
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setError("");
    try {
      await api.delete(`/bookings/${deleteId}`);
      setBookings((prev) => prev.filter((b) => b.id !== deleteId));
      setDeleteId(null);
    } catch (err) {
      console.error(err);
      setError("Failed to delete booking");
    }
  };

  const renderSessionLabel = (session) => {
    if (!session) return "";
    return `${session.date} ${session.start_time}–${session.end_time}`;
  };

  const filteredBookings = bookings.filter((b) => {
    const matchStatus = statusFilter ? b.status === statusFilter : true;
    const matchPlayer = playerFilter ? b.player_id === Number(playerFilter) : true;
    return matchStatus && matchPlayer;
  });

  const renderStatusChip = (status) => {
    let color = "warning";
    if (status === "confirmed") color = "success";
    if (status === "cancelled") color = "error";
    return (
      <Chip
        label={status}
        size="small"
        color={color}
        variant="outlined"
        sx={{ textTransform: "capitalize" }}
      />
    );
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Bookings
      </Typography>
      <Typography variant="body2" sx={{ mb: 2 }}>
        Manage player bookings, update status, and track sessions.
      </Typography>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography variant="subtitle1" gutterBottom>
          Add Booking
        </Typography>
        <form onSubmit={handleCreateSubmit}>
          <Stack direction="row" spacing={2} flexWrap="wrap">
            <FormControl size="small" sx={{ minWidth: 180 }}>
              <InputLabel id="player-label">Player</InputLabel>
              <Select
                labelId="player-label"
                label="Player"
                name="player_id"
                value={createForm.player_id}
                onChange={handleCreateChange}
              >
                {players.map((p) => (
                  <MenuItem key={p.id} value={p.id}>
                    {p.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl size="small" sx={{ minWidth: 260 }}>
              <InputLabel id="session-label">Session</InputLabel>
              <Select
                labelId="session-label"
                label="Session"
                name="session_id"
                value={createForm.session_id}
                onChange={handleCreateChange}
              >
                {sessions.map((s) => (
                  <MenuItem key={s.id} value={s.id}>
                    {renderSessionLabel(s)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl size="small" sx={{ minWidth: 150 }}>
              <InputLabel id="status-label">Status</InputLabel>
              <Select
                labelId="status-label"
                label="Status"
                name="status"
                value={createForm.status}
                onChange={handleCreateChange}
              >
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="confirmed">Confirmed</MenuItem>
                <MenuItem value="cancelled">Cancelled</MenuItem>
              </Select>
            </FormControl>

            <Button type="submit" variant="contained" color="secondary">
              Add
            </Button>
          </Stack>
          {error && (
            <Typography color="error" variant="body2" sx={{ mt: 1 }}>
              {error}
            </Typography>
          )}
        </form>
      </Paper>

      <Paper sx={{ p: 2 }}>
        <Stack
          direction="row"
          spacing={2}
          sx={{ mb: 2 }}
          flexWrap="wrap"
          alignItems="center"
        >
          <Typography variant="subtitle1">All Bookings</Typography>

          <Box sx={{ flexGrow: 1 }} />

          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel id="filter-status-label">Status</InputLabel>
            <Select
              labelId="filter-status-label"
              label="Status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="pending">Pending</MenuItem>
              <MenuItem value="confirmed">Confirmed</MenuItem>
              <MenuItem value="cancelled">Cancelled</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 180 }}>
            <InputLabel id="filter-player-label">Player</InputLabel>
            <Select
              labelId="filter-player-label"
              label="Player"
              value={playerFilter}
              onChange={(e) => setPlayerFilter(e.target.value)}
            >
              <MenuItem value="">All</MenuItem>
              {players.map((p) => (
                <MenuItem key={p.id} value={p.id}>
                  {p.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Button
            size="small"
            variant="outlined"
            onClick={() => {
              setStatusFilter("");
              setPlayerFilter("");
            }}
          >
            Clear filters
          </Button>
        </Stack>

        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Player</TableCell>
                <TableCell>Session</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredBookings.map((b) => (
                <TableRow key={b.id}>
                  <TableCell>{b.player_name}</TableCell>
                  <TableCell>
                    {b.session_date} {b.session_start_time}–{b.session_end_time}
                  </TableCell>
                  <TableCell>{renderStatusChip(b.status)}</TableCell>
                  <TableCell align="right">
                    <IconButton
                      size="small"
                      color="primary"
                      onClick={() => openEdit(b)}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => setDeleteId(b.id)}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {filteredBookings.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4}>No bookings found</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Edit dialog */}
      <Dialog
        open={!!editingBooking}
        onClose={() => setEditingBooking(null)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Edit booking</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <FormControl size="small" sx={{ minWidth: 180 }}>
              <InputLabel id="edit-player-label">Player</InputLabel>
              <Select
                labelId="edit-player-label"
                label="Player"
                name="player_id"
                value={editForm.player_id}
                onChange={handleEditChange}
              >
                {players.map((p) => (
                  <MenuItem key={p.id} value={p.id}>
                    {p.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl size="small" sx={{ minWidth: 260 }}>
              <InputLabel id="edit-session-label">Session</InputLabel>
              <Select
                labelId="edit-session-label"
                label="Session"
                name="session_id"
                value={editForm.session_id}
                onChange={handleEditChange}
              >
                {sessions.map((s) => (
                  <MenuItem key={s.id} value={s.id}>
                    {renderSessionLabel(s)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl size="small" sx={{ minWidth: 150 }}>
              <InputLabel id="edit-status-label">Status</InputLabel>
              <Select
                labelId="edit-status-label"
                label="Status"
                name="status"
                value={editForm.status}
                onChange={handleEditChange}
              >
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="confirmed">Confirmed</MenuItem>
                <MenuItem value="cancelled">Cancelled</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditingBooking(null)}>Cancel</Button>
          <Button variant="contained" onClick={handleEditSave}>
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete confirm dialog */}
      <Dialog open={!!deleteId} onClose={() => setDeleteId(null)}>
        <DialogTitle>Delete booking?</DialogTitle>
        <DialogContent>
          <Typography variant="body2">
            This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteId(null)}>Cancel</Button>
          <Button color="error" onClick={handleDelete}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default BookingsPage;
