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

function PlayersPage() {
  const [players, setPlayers] = useState([]);
  const [programs, setPrograms] = useState([]);

  const [createForm, setCreateForm] = useState({
    name: "",
    phone: "",
    program_id: "",
  });

  const [editingPlayer, setEditingPlayer] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    phone: "",
    program_id: "",
  });

  const [deleteId, setDeleteId] = useState(null);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const [playersRes, programsRes] = await Promise.all([
        api.get("/players"),
        api.get("/programs"),
      ]);
      setPlayers(playersRes.data);
      setPrograms(programsRes.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load players");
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

    if (!createForm.name || !createForm.phone || !createForm.program_id) {
      setError("Name, phone, and program are required");
      return;
    }

    try {
      const res = await api.post("/players", createForm);
      setPlayers((prev) => [...prev, res.data]);
      setCreateForm({ name: "", phone: "", program_id: "" });
    } catch (err) {
      console.error(err);
      setError("Failed to create player");
    }
  };

  const openEdit = (player) => {
    setEditingPlayer(player);
    setEditForm({
      name: player.name || "",
      phone: player.phone || "",
      program_id: player.program_id || "",
    });
  };

  const handleEditChange = (e) => {
    setEditForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleEditSave = async () => {
    if (!editingPlayer) return;
    setError("");

    if (!editForm.name || !editForm.phone || !editForm.program_id) {
      setError("Name, phone, and program are required");
      return;
    }

    try {
      const res = await api.put(`/players/${editingPlayer.id}`, editForm);
      setPlayers((prev) =>
        prev.map((p) => (p.id === editingPlayer.id ? res.data : p))
      );
      setEditingPlayer(null);
    } catch (err) {
      console.error(err);
      setError("Failed to update player");
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setError("");
    try {
      await api.delete(`/players/${deleteId}`);
      setPlayers((prev) => prev.filter((p) => p.id !== deleteId));
      setDeleteId(null);
    } catch (err) {
      console.error(err);
      setError("Failed to delete player");
    }
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Players
      </Typography>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography variant="subtitle1" gutterBottom>
          Add Player
        </Typography>
        <form onSubmit={handleCreateSubmit}>
          <Stack direction="row" spacing={2} flexWrap="wrap">
            <TextField
              label="Name"
              name="name"
              size="small"
              value={createForm.name}
              onChange={handleCreateChange}
            />
            <TextField
              label="Phone"
              name="phone"
              size="small"
              value={createForm.phone}
              onChange={handleCreateChange}
            />
            <FormControl size="small" sx={{ minWidth: 180 }}>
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
          All Players
        </Typography>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Program</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {players.map((p) => (
                <TableRow key={p.id}>
                  <TableCell>{p.name}</TableCell>
                  <TableCell>{p.program_name}</TableCell>
                  <TableCell>{p.phone}</TableCell>
                  <TableCell align="right">
                    <IconButton
                      size="small"
                      color="primary"
                      onClick={() => openEdit(p)}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => setDeleteId(p.id)}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {players.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4}>No players yet</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Edit dialog */}
      <Dialog
        open={!!editingPlayer}
        onClose={() => setEditingPlayer(null)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>Edit player</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Name"
              name="name"
              size="small"
              value={editForm.name}
              onChange={handleEditChange}
            />
            <TextField
              label="Phone"
              name="phone"
              size="small"
              value={editForm.phone}
              onChange={handleEditChange}
            />
            <FormControl size="small" sx={{ minWidth: 180 }}>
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
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditingPlayer(null)}>Cancel</Button>
          <Button variant="contained" onClick={handleEditSave}>
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete confirm dialog */}
      <Dialog open={!!deleteId} onClose={() => setDeleteId(null)}>
        <DialogTitle>Delete player?</DialogTitle>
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

export default PlayersPage;
