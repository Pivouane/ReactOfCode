import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import App from "./App.tsx";
import "./index.css";
import Challenge from "./components/Challenge.tsx";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter basename="ReactOfCode">
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/:year/:day" element={<Challenge />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
