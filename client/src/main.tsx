import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { AuthProvider } from "./context/AuthProvider";

// wrapping App with AuthProvider
// Makes user, token, login, register, logout available app-wide (provides global auth state)
// Any component inside <App /> can access auth via useAuth() (Enables React Context)
// avoids prop drilling
// ensures hook safety
// ensures good scaling as future pages will automatically get auth access
const domNode = document.getElementById("root");

const root = ReactDOM.createRoot(domNode!)
  
root.render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
