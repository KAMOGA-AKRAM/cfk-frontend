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
  Box,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

function ProgramsPage() {
  const [programs, setPrograms] = useState([]);

  const [createForm, setCreateForm] = useState({
    name: "",
    description: "",
    price: "",
  });

  const [editingProgram, setEditingProgram] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    description: "",
    price: "",
  });

  const [deleteId, setDeleteId] = useState(null);
  const [error, setError] = useState("");

  const loadPrograms = async () => {
    try {
      const res = await api.get("/programs");
      setPrograms(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load programs");
    }
  };

  useEffect(() => {
    loadPrograms();
  }, []);

  const handleCreateChange = (e) => {
    setCreateForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!createForm.name) {
      setError("Name is required");
      return;
    }

    try {
      const payload = {
        ...createForm,
        price: createForm.price ? Number(createForm.price) : null,
      };
      const res = await api.post("/programs", payload);
      setPrograms((prev) => [...prev, res.data]);
      setCreateForm({ name: "", description: "", price: "" });
    } catch (err) {
      console.error(err);
      setError("Failed to create program");
    }
  };

  const openEdit = (program) => {
    setEditingProgram(program);
    setEditForm({
      name: program.name || "",
      description: program.description || "",
      price: program.price ?? "",
    });
  };

  const handleEditChange = (e) => {
    setEditForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleEditSave = async () => {
    if (!editingProgram) return;
    setError("");

    if (!editForm.name) {
      setError("Name is required");
      return;
    }

    try {
      const payload = {
        ...editForm,
        price: editForm.price ? Number(editForm.price) : null,
      };
      const res = await api.put(`/programs/${editingProgram.id}`, payload);
      setPrograms((prev) =>
        prev.map((p) => (p.id === editingProgram.id ? res.data : p))
      );
      setEditingProgram(null);
    } catch (err) {
      console.error(err);
      setError("Failed to update program");
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setError("");
    try {
      await api.delete(`/programs/${deleteId}`);
      setPrograms((prev) => prev.filter((p) => p.id !== deleteId));
      setDeleteId(null);
    } catch (err) {
      console.error(err);
      setError("Failed to delete program");
    }
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Programs
      </Typography>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography variant="subtitle1" gutterBottom>
          Add Program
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
              label="Description"
              name="description"
              size="small"
              value={createForm.description}
              onChange={handleCreateChange}
            />
            <TextField
              label="Price"
              name="price"
              type="number"
              size="small"
              value={createForm.price}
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
          All Programs
        </Typography>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Description</TableCell>
                <TableCell>Price</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {programs.map((p) => (
                <TableRow key={p.id}>
                  <TableCell>{p.name}</TableCell>
                  <TableCell>{p.description}</TableCell>
                  <TableCell>
                    {p.price != null ? `UGX ${p.price}` : "-"}
                  </TableCell>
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
              {programs.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4}>No programs yet</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Edit dialog */}
      <Dialog
        open={!!editingProgram}
        onClose={() => setEditingProgram(null)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>Edit program</DialogTitle>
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
              label="Description"
              name="description"
              size="small"
              value={editForm.description}
              onChange={handleEditChange}
            />
            <TextField
              label="Price"
              name="price"
              type="number"
              size="small"
              value={editForm.price}
              onChange={handleEditChange}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditingProgram(null)}>Cancel</Button>
          <Button variant="contained" onClick={handleEditSave}>
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete confirm dialog */}
      <Dialog open={!!deleteId} onClose={() => setDeleteId(null)}>
        <DialogTitle>Delete program?</DialogTitle>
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

export default ProgramsPage;
