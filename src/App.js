import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import RegistrationForm from "./components/RegistrationForm";

function App() {
  const appName = process.env.REACT_APP_APP_NAME || "User Registration Portal";
  const apiUrl = process.env.REACT_APP_API_BASE_URL;

  return (
    <div className="app-wrapper">
      {/* Header */}
      
      {/* Main content */}
      <div className="container" style={{ maxWidth: 700 }}>
        <div className="text-center mb-4">
          <h1 className="display-6 fw-bold">User Registration</h1>
          <p className="text-muted">
            Submitting to{" "}
            <a href={apiUrl} target="_blank" rel="noreferrer" className="text-decoration-none">
              {apiUrl}
            </a>{" "}
            — a dummy REST API for testing.
          </p>
        </div>

        <RegistrationForm />
      </div>

      {/* Footer */}
      <footer className="text-center mt-5 pb-4 text-muted">
        <small>React Application </small>
      </footer>
    </div>
  );
}

export default App;
