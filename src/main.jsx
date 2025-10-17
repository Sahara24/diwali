import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import UserDetailsForm from "./UserDetailsForm.jsx";
import Quiz from "./Quiz.jsx";

const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/details", element: <UserDetailsForm /> },
  { path: "/quiz", element: <Quiz /> },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
