import { BrowserRouter, Route, Routes } from "react-router-dom";
import About from "./pages/About";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import DesignSystem from "./pages/DesignSystem";
import ScrollManager from "./components/ScrollManager";
import CursorTrail from "./components/CursorTrail";
import ChatBot from "./design-system/ChatBot";

function basename() {
  const raw = import.meta.env.BASE_URL ?? "/";
  if (raw === "/") return undefined;
  return raw.replace(/\/$/, "");
}

export default function App() {
  return (
    <BrowserRouter basename={basename()}>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/design-system" element={<DesignSystem />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <CursorTrail />
      <ChatBot />
    </BrowserRouter>
  );
}
