import { createBrowserRouter, Navigate } from "react-router";
import { AppLayout } from "./components/Layout";
import { AssessView } from "./views/AssessView";
import { ChartView } from "./views/ChartView";
import { SettingsView } from "./views/SettingsView";
import { AppProvider } from "./context";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <AppProvider>
        <AppLayout />
      </AppProvider>
    ),
    children: [
      { index: true, element: <Navigate to="/assess" replace /> },
      { path: "assess", Component: AssessView },
      { path: "chart", Component: ChartView },
      { path: "settings", Component: SettingsView },
    ],
  },
]);
