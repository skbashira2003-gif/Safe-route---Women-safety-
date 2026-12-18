import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Components
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

// Pages
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import MyJourney from "./pages/MyJourney.jsx";
import Destination from "./pages/Destination.jsx";
import Profile from "./pages/Profile.jsx";
import SourceHub from "./pages/SourceHub.jsx";

import TrustedContacts from "./pages/Trustedcontacts.jsx";
import "./App.css";




// Common layout
function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home */}
        <Route
          path="/"
          element={
            <Layout>
              <Home />
            </Layout>
          }
        />

        {/* Authentication */}
        <Route
          path="/login"
          element={
            <Layout>
              <Login />
            </Layout>
          }
        />

        <Route
          path="/register"
          element={
            <Layout>
              <Register />
            </Layout>
          }
        />

        {/* Main pages */}
        <Route
          path="/dashboard"
          element={
            <Layout>
              <Dashboard />
            </Layout>
          }
        />

        <Route
          path="/myjourney"
          element={
            <Layout>
              <MyJourney />
            </Layout>
          }
        />

        <Route
          path="/destination"
          element={
            <Layout>
              <Destination />
            </Layout>
          }
        />

        <Route
          path="/profile"
          element={
            <Layout>
              <Profile />
            </Layout>
          }
        />

        <Route
          path="/sourcehub"
          element={
            <Layout>
              <SourceHub />
            </Layout>
          }
        />

        <Route
          path="/trustedcontacts"
          element={
            <Layout>
              <TrustedContacts />
            </Layout>
          }
        />

        {/* Unknown route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;