import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { CardMenuProvider } from "./context/CardMenuContext.jsx";
import "ckeditor5/ckeditor5.css";
import "./custom.css";

createRoot(document.getElementById("root")).render(
  <CardMenuProvider>
    <App />
  </CardMenuProvider>
);
