import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Login";
import Signup from "./SignUp";
import RoleSelection from "./RoleSelection";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Default route → login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Login */}
        <Route path="/login" element={<Login />} />

        {/* Role selection page */}
        <Route path="/role" element={<RoleSelection />} />

        {/* Redirect /signup to /role */}
        <Route path="/signup" element={<Navigate to="/role" replace />} />

        {/* Separate signup pages */}
        <Route path="/signup/farmer" element={<Signup role="farmer" />} />
        <Route path="/signup/distributor" element={<Signup role="distributor" />} />
        <Route path="/signup/retailer" element={<Signup role="retailer" />} />
      </Routes>
    </Router>
  );
}
