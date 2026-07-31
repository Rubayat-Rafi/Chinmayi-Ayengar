import { createBrowserRouter } from "react-router";
import Layout from "../components/Layout";
import Home from "../pages/Home";
import Portfolio from "../pages/Portfolio";
import Collab from "../pages/Collab";
import NotFound from "../pages/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "portfolio", element: <Portfolio /> },
      { path: "collab", element: <Collab /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default router;
