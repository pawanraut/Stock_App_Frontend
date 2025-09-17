import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";

function App() {
  const [accessToken, setAccessToken] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestToken = params.get("request_token");
    if (requestToken) {
      setAccessToken(requestToken);
    }
  }, []);

  return (
    <Router>
      <Routes>
        <Route 
          path="/" 
          element={accessToken ? <Navigate to="/dashboard" /> : <LoginPage setAccessToken={setAccessToken} />} 
        />
        <Route 
          path="/dashboard" 
          element={accessToken ? <Dashboard accessToken={accessToken} /> : <Navigate to="/" />} 
        />
      </Routes>
    </Router>
  );
}

export default App;
