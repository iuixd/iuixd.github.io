import { createHashRouter, RouterProvider, Outlet, ScrollRestoration } from "react-router-dom";
import Home from "./components/Home";
import { lazy, Suspense } from "react";
import { MotionConfig } from "framer-motion";
const About = lazy(() => import("./components/About"));
const RecentProjects = lazy(() => import("./components/RecentProjects"));
const AIVideos = lazy(() => import("./components/AIVideos"));
const GitHub = lazy(() => import("./components/GitHub"));
const Contact = lazy(() => import("./components/Contact"));
import NotFound from "./components/NotFound";
import Navbar from "./components/Navbar";
import NewYearGreeting from "./components/new-year-greeting/NewYearGreeting";
import { AvatarProvider } from "./context/AvatarContext";

// Define layout with navbar
const Layout = () => (
  <AvatarProvider>
    <Navbar />
    <Outlet />
    {/* New navigations (links, back-to-home button) open at the top of the page;
        browser Back/Forward return to where the visitor left off. */}
    <ScrollRestoration />
  </AvatarProvider>
);

const router = createHashRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      {
        index: true, // Default page at /srikumar
        element: <Home />,
      },
      {
        path: "about",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <About />
          </Suspense>
        ),
      },
      {
        path: "recent-projects",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <RecentProjects />
          </Suspense>
        ),
      },
      {
        path: "GenAI-Videos",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <AIVideos />
          </Suspense>
        ),
      },
      {
        path: "github",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <GitHub />
          </Suspense>
        ),
      },
      {
        path: "contact",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <Contact />
          </Suspense>
        ),
      },
    ],
  },
]);

function App() {
  // Honour the OS "reduce motion" setting: Framer Motion skips movement and keeps fades.
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider router={router} />
      <NewYearGreeting />
    </MotionConfig>
  );
}

export default App;
