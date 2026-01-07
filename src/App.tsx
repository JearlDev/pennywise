import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from "react-router-dom";

// layouts and pages
import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    // TODO: use context for theme management
    localStorage.setItem("theme", "dark");

    const selectedTheme = localStorage.getItem("theme");

    const root = document.documentElement;

    if (selectedTheme) {
      root.classList.add(selectedTheme);
    }
  }, []);

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    )
  );

  return <RouterProvider router={router} />;
}
