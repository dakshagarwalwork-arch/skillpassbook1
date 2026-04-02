import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./globals.css"; // This imports the Tailwind CSS we created earlier

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
