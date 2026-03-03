import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import DonationForm from "./pages/DonationForm";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/donate/:ngoId"
          element={
            <PrivateRoute>
              <DonationForm />
            </PrivateRoute>
          }
        />

      </Routes>
    </Router>
  );
}

export default App;
