import { Route, Routes } from "react-router-dom";
import { Suspense, lazy } from "react";
import { Layout } from "./components/Layout";
import Home from "./pages/Home";
import ProjectPage from "./pages/ProjectPage";
import JournalPage from "./pages/JournalPage";
import NotFound from "./pages/NotFound";

// Journal articles are code-split because they pull in the markdown renderer.
const ArticlePage = lazy(() => import("./pages/ArticlePage"));

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="work/:slug" element={<ProjectPage />} />
        <Route path="journal" element={<JournalPage />} />
        <Route
          path="journal/:slug"
          element={
            <Suspense fallback={<div className="min-h-svh" />}>
              <ArticlePage />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
