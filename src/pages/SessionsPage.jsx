import React, { useEffect, useState } from "react";
import { api } from "../api";
import {
  Typography,
  Paper,
  TextField,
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
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

function SessionsPage() {
  const [sessions, setSessions] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [courts, setCourts] = useState([]);

  const [createForm, setCreateForm] = useState({
    program_id: "",
    court_id: "",
    coach_id: 1,
    date: "",
    start_time: "",
    end_time: "",
    max_players: "",
  });

  const [editingSession, setEditingSession] = useState(null);
  const [editForm, setEditForm] = useState({
    program_id: "",
    court_id: "",
    coach_id: 1,
    date: "",
    start_time: "",
    end_time: "",
    max_players: "",
  });

  const [deleteId, setDeleteId] = useState(null);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const [sessionsRes, programsRes, courtsRes] = await Promise.all([
        api.get("/sessions"),
        api.get("/programs"),
        api.get("/courts"),
      ]);
      setSessions(sessionsRes.data);
      setPrograms(programsRes.data);
      setCourts(courtsRes.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load sessions");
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

    const { program_id, court_id, date, start_time, end_time } = createForm;
    if (!program_id || !court_id || !date || !start_time || !end_time) {
      setError("Program, court, date and time are required");
      return;
    }

    try {
      const payload = {
        ...createForm,
        max_players: createForm.max_players
          ? Number(createForm.max_players)
          : null,
      };
      const res = await api.post("/sessions", payload);
      setSessions((prev) => [...prev, res.data]);
      setCreateForm({
        program_id: "",
        court_id: "",
        coach_id: 1,
        date: "",
        start_time: "",
        end_time: "",
        max_players: "",
      });
    } catch (err) {
      console.error(err);
      setError("Failed to create session");
    }
  };

  const openEdit = (session) => {
    setEditingSession(session);
    setEditForm({
      program_id: session.program_id || "",
      court_id: session.court_id || "",
      coach_id: session.coach_id || 1,
      date: session.date || "",
      start_time: session.start_time || "",
      end_time: session.end_time || "",
      max_players: session.max_players ?? "",
    });
  };

  const handleEditChange = (e) => {
    setEditForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleEditSave = async () => {
    if (!editingSession) return;
    setError("");

    const { program_id, court_id, date, start_time, end_time } = editForm;
    if (!program_id || !court_id || !date || !start_time || !end_time) {
      setError("Program, court, date and time are required");
      return;
    }

    try {
      const payload = {
        ...editForm,
        max_players: editForm.max_players
          ? Number(editForm.max_players)
          : null,
      };
      const res = await api.put(`/sessions/${editingSession.id}`, payload);
      setSessions((prev) =>
        prev.map((s) => (s.id === editingSession.id ? res.data : s))
      );
      setEditingSession(null);
    } catch (err) {
      console.error(err);
      setError("Failed to update session");
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setError("");
    try {
      await api.delete(`/sessions/${deleteId}`);
      setSessions((prev) => prev.filter((s) => s.id !== deleteId));
      setDeleteId(null);
    } catch (err) {
      console.error(err);
      setError("Failed to delete session");
    }
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Sessions
      </Typography>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography variant="subtitle1" gutterBottom>
          Add Session
        </Typography>
        <form onSubmit={handleCreateSubmit}>
          <Stack direction="row" spacing={2} flexWrap="wrap">
            <FormControl size="small" sx={{ minWidth: 160 }}>
              <InputLabel id="program-label">Program</InputLabel>
              <Select
                labelId="program-label"
                label="Program"
                name="program_id"
                value={createForm.program_id}
                onChange={handleCreateChange}
              >
                {programs.map((p) => (
                  <MenuItem key={p.id} value={p.id}>
                    {p.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl size="small" sx={{ minWidth: 140 }}>
              <InputLabel id="court-label">Court</InputLabel>
              <Select
                labelId="court-label"
                label="Court"
                name="court_id"
                value={createForm.court_id}
                onChange={handleCreateChange}
              >
                {courts.map((c) => (
                  <MenuItem key={c.id} value={c.id}>
                    {c.name}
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
              value={createForm.date}
              onChange={handleCreateChange}
            />
            <TextField
              name="start_time"
              label="Start"
              type="time"
              size="small"
              InputLabelProps={{ shrink: true }}
              value={createForm.start_time}
              onChange={handleCreateChange}
            />
            <TextField
              name="end_time"
              label="End"
              type="time"
              size="small"
              InputLabelProps={{ shrink: true }}
              value={createForm.end_time}
              onChange={handleCreateChange}
            />
            <TextField
              name="max_players"
              label="Max players"
              type="number"
              size="small"
              value={createForm.max_players}
              onChange={handleCreateChange}
            />
            <Button type="submit" variant="contained">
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
        <Typography variant="subtitle1" gutterBottom>
          All Sessions
        </Typography>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Date</TableCell>
                <TableCell>Time</TableCell>
                <TableCell>Program</TableCell>
                <TableCell>Court</TableCell>
                <TableCell>Max players</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {sessions.map((s) => (
                <TableRow key={s.id}>
                  <TableCell>{s.date}</TableCell>
                  <TableCell>
                    {s.start_time} – {s.end_time}
                  </TableCell>
                  <TableCell>{s.program_name}</TableCell>
                  <TableCell>{s.court_name}</TableCell>
                  <TableCell>{s.max_players || "-"}</TableCell>
                  <TableCell align="right">
                    <IconButton
                      size="small"
                      color="primary"
                      onClick={() => openEdit(s)}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => setDeleteId(s.id)}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {sessions.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6}>No sessions yet</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Edit dialog */}
      <Dialog
        open={!!editingSession}
        onClose={() => setEditingSession(null)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Edit session</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <FormControl size="small" sx={{ minWidth: 160 }}>
              <InputLabel id="edit-program-label">Program</InputLabel>
              <Select
                labelId="edit-program-label"
                label="Program"
                name="program_id"
                value={editForm.program_id}
                onChange={handleEditChange}
              >
                {programs.map((p) => (
                  <MenuItem key={p.id} value={p.id}>
                    {p.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl size="small" sx={{ minWidth: 140 }}>
              <InputLabel id="edit-court-label">Court</InputLabel>
              <Select
                labelId="edit-court-label"
                label="Court"
                name="court_id"
                value={editForm.court_id}
                onChange={handleEditChange}
              >
                {courts.map((c) => (
                  <MenuItem key={c.id} value={c.id}>
                    {c.name}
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
              value={editForm.date}
              onChange={handleEditChange}
            />
            <TextField
              name="start_time"
              label="Start"
              type="time"
              size="small"
              InputLabelProps={{ shrink: true }}
              value={editForm.start_time}
              onChange={handleEditChange}
            />
            <TextField
              name="end_time"
              label="End"
              type="time"
              size="small"
              InputLabelProps={{ shrink: true }}
              value={editForm.end_time}
              onChange={handleEditChange}
            />
            <TextField
              name="max_players"
              label="Max players"
              type="number"
              size="small"
              value={editForm.max_players}
              onChange={handleEditChange}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditingSession(null)}>Cancel</Button>
          <Button variant="contained" onClick={handleEditSave}>
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete confirm dialog */}
      <Dialog open={!!deleteId} onClose={() => setDeleteId(null)}>
        <DialogTitle>Delete session?</DialogTitle>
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

export default SessionsPage;
