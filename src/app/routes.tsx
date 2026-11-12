import { createBrowserRouter } from "react-router";
import HomePage from "../HomePage";
import ProjectPage from "../ProjectPage";

export const router = createBrowserRouter([
  { path: "/", Component: HomePage },
  { path: "/work/:slug", Component: ProjectPage },
  { path: "*", Component: HomePage },
]);
