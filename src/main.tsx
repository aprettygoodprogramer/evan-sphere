import { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Page from "./components/Page.tsx";
import App from "./landingPage/App.tsx";
import About from "./about/About.tsx";
import Contact from "./contact/Contact.tsx";
import HangMan from "./HangMan/hangman.tsx";
import SpaceshipGamea from "./GamePages/spaceshipgameFile.tsx";
import TowerDefence from "./GamePages/towerdefencepage.tsx";
import Blogy from "./blog/blogy.tsx";
import Posts from "./blog/Posts.tsx";
import PostPage from "./blog/PostPage.tsx";
import SortingVisualizer from "./sortingAlg/sortingAlg.tsx";
import Home from "./JournalingApp/home.tsx";
import Portfoli from "./portfolio/app.tsx";
import ProceduralContent from "./ProceduralContentGenerator/ProceduralContent.tsx";

const TimeManager = lazy(() => import("./TimeManager/TimeManagerPage.tsx"));
const DrawingGrid = lazy(() => import("./pathfinding/DrawingGrid.tsx"));

const NotFound = () => (
  <Page title="Page not found" centered>
    <div className="page-head">
      <h1>404</h1>
      <p>This page drifted off the grid.</p>
    </div>
  </Page>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <NotFound />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/contact",
    element: <Contact />,
  },
  {
    path: "/hangman",
    element: <HangMan />,
  },
  {
    path: "/SpaceShipGame",
    element: <SpaceshipGamea />,
  },
  {
    path: "/Towerdefence",
    element: <TowerDefence />,
  },
  {
    path: "/TimeManager",
    element: (
      <Suspense fallback={<p className="page">Loading…</p>}>
        <TimeManager />
      </Suspense>
    ),
  },
  {
    path: "/blog",
    element: <Blogy />,
    children: [
      { index: true, element: <Posts /> },
      { path: ":slug", element: <PostPage /> },
    ],
  },
  {
    path: "/sortingAlg",
    element: <SortingVisualizer />,
  },
  {
    path: "/Journoling",
    element: <Home />,
  },
  {
    path: "/portfolio",
    element: <Portfoli />,
  },
  {
    path: "/ProceduralContentGenerator",
    element: <ProceduralContent />,
  },
  {
    path: "/pathfinding",
    element: (
      <Suspense fallback={<p className="page">Loading…</p>}>
        <DrawingGrid />
      </Suspense>
    ),
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
