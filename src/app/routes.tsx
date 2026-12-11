import { createBrowserRouter } from "react-router";
import GreyAreaPage from "../GreyAreaPage";
import HomePage from "../HomePage";
import ProjectPage from "../ProjectPage";

export const router = createBrowserRouter([
  { path: "/", Component: HomePage },
  { path: "/work/kinetic-bloom", Component: GreyAreaPage },
  { path: "/work/:slug", Component: ProjectPage },
  { path: "*", Component: HomePage },
]);
