// src/pages/DashboardPage.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import {
  Typography,
  Grid,
  Paper,
  Box,
  Button,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Stack,
} from "@mui/material";

function DashboardPage() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    players: 0,
    programs: 0,
    sessions: 0,
    bookings: 0,
  });
  const [recentPlayers, setRecentPlayers] = useState([]);
  const [upcomingSessions, setUpcomingSessions] = useState([]);

  const loadData = async () => {
    try {
      const [playersRes, programsRes, sessionsRes, bookingsRes] =
        await Promise.all([
          api.get("/players"),
          api.get("/programs"),
          api.get("/sessions"),
          api.get("/bookings"),
        ]);

      setStats({
        players: playersRes.data.length,
        programs: programsRes.data.length,
        sessions: sessionsRes.data.length,
        bookings: bookingsRes.data.length,
      });

      // last 5 players by id (or created_at)
      const playersSorted = [...playersRes.data].sort(
        (a, b) => b.id - a.id
      );
      setRecentPlayers(playersSorted.slice(0, 5));

      // next 5 upcoming sessions by date/time if you have date field
      const sessionsSorted = [...sessionsRes.data].sort((a, b) => {
        const aKey = `${a.date} ${a.start_time}`;
        const bKey = `${b.date} ${b.start_time}`;
        return aKey.localeCompare(bKey);
      });
      setUpcomingSessions(sessionsSorted.slice(0, 5));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const StatCard = ({ title, value, color, onClick }) => (
    <Paper
      sx={{
        p: 2,
        cursor: onClick ? "pointer" : "default",
        borderTop: 4,
        borderColor: color,
      }}
      onClick={onClick}
      elevation={3}
    >
      <Typography variant="subtitle2" color="text.secondary">
        {title}
      </Typography>
      <Typography variant="h4">{value}</Typography>
    </Paper>
  );

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        CFK Dashboard
      </Typography>
      <Typography variant="body2" sx={{ mb: 3 }}>
        Quick overview of players, programs, sessions, and bookings in the
        CFK system.
      </Typography>

      {/* Top stats row */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Players"
            value={stats.players}
            color="primary.main"
            onClick={() => navigate("/players")}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Programs"
            value={stats.programs}
            color="secondary.main"
            onClick={() => navigate("/programs")}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Sessions"
            value={stats.sessions}
            color="primary.main"
            onClick={() => navigate("/sessions")}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Bookings"
            value={stats.bookings}
            color="secondary.main"
            onClick={() => navigate("/bookings")}
          />
        </Grid>
      </Grid>

      {/* Lower section: players + sessions */}
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              sx={{ mb: 1 }}
            >
              <Typography variant="h6">Recent Players</Typography>
              <Button
                size="small"
                variant="outlined"
                color="primary"
                onClick={() => navigate("/players")}
              >
                View all
              </Button>
            </Stack>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Program</TableCell>
                    <TableCell>Phone</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {recentPlayers.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell>{p.name}</TableCell>
                      <TableCell>{p.program_name}</TableCell>
                      <TableCell>{p.phone}</TableCell>
                    </TableRow>
                  ))}
                  {recentPlayers.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={3}>No players yet</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              sx={{ mb: 1 }}
            >
              <Typography variant="h6">Upcoming Sessions</Typography>
              <Button
                size="small"
                variant="outlined"
                color="secondary"
                onClick={() => navigate("/sessions")}
              >
                View all
              </Button>
            </Stack>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Date</TableCell>
                    <TableCell>Time</TableCell>
                    <TableCell>Program</TableCell>
                    <TableCell>Court</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {upcomingSessions.map((s) => (
                    <TableRow key={s.id}>
                      <TableCell>{s.date}</TableCell>
                      <TableCell>
                        {s.start_time} – {s.end_time}
                      </TableCell>
                      <TableCell>{s.program_name}</TableCell>
                      <TableCell>{s.court_name}</TableCell>
                    </TableRow>
                  ))}
                  {upcomingSessions.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={4}>No sessions yet</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

export default DashboardPage;
