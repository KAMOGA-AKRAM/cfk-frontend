// src/App.js
import React from "react";
import { Routes, Route } from "react-router-dom";
import AdminLayout from "./Layout/AdminLayout";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import PlayersPage from "./pages/PlayersPage";
import ProgramsPage from "./pages/ProgramsPage";
import BookingsPage from "./pages/BookingsPage";
import PublicBookingPage from "./pages/PublicBookingPage";

import SessionsPage from "./pages/SessionsPage";

<Route path="/sessions" element={<SessionsPage />} />


function App() {
  return (
    <AdminLayout>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/players" element={<PlayersPage />} />
        <Route path="/programs" element={<ProgramsPage />} />
        <Route path="/bookings" element={<BookingsPage />} />
        {/* Public page for linking from CFK website */}
        <Route path="/public/book" element={<PublicBookingPage />} />
      </Routes>
    </AdminLayout>
  );
}

export default App;


