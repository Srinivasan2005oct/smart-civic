import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import AdminRoute from "./pages/AdminRoute";
import CitizenRoute from "./pages/CitizenRoute";
import SignupPage from "./pages/SignupPage";
import Home from "./pages/Home";
import ComplaintForm from "./pages/ComplaintForm";
import TrackComplaint from "./pages/TrackComplaint";

import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import AdminLoginPage from "./pages/AdminLoginPage";
import UserLoginPage from "./pages/CitizenLoginPage";
import FeedbackForm from "./pages/FeedbackForm";
import AdminFeedback from "./pages/AdminFeedback";
import AdminLayout from "./pages/AdminLayout";
import { Navigate } from "react-router-dom";
import Chatbot from "./components/Chatbot";

function AppContent() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/complaint" element={<CitizenRoute><ComplaintForm /></CitizenRoute>} />
        <Route path="/track" element={<CitizenRoute><TrackComplaint /></CitizenRoute>} />


        <Route path="/login" element={<UserLoginPage />} />
        <Route path="/admin-login" element={<AdminLoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/admin" element={
          <AdminRoute>
            <AdminLayout />
          </AdminRoute>
        }>
          <Route index element={<AdminDashboard />} />
          <Route path="track" element={<TrackComplaint />} />
          <Route path="feedback" element={<AdminFeedback />} />
        </Route>


        <Route path="/feedback" element={<CitizenRoute><FeedbackForm /></CitizenRoute>} />

      </Routes>
      <Chatbot />
    </>
  );

}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;

