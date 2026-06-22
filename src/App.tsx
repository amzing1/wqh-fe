import { Route, Routes } from "react-router";
import { Toaster } from "sonner";
import VideoMixCut from "./pages/video-mix-cut";
import LabelToolPage from "./pages/label-tool";
import AigcPage from "./pages/aigc";
import DocEditorPage from "./pages/doc-editor";
import FlowPage from "./pages/flow";
import HomePage from "./pages/home";
import LoginPage from "./pages/login";
import MainLayout from "./components/layouts/MainLayout";

export default function App() {
  return (
    <>
      <div className="w-screen h-screen bg-white">
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" index element={<HomePage />}></Route>
            <Route
              path="/label-tool"
              element={<LabelToolPage />}
            ></Route>
            <Route path="/video-mix" element={<VideoMixCut />}></Route>
            <Route path="/aigc" index element={<AigcPage />}></Route>
            <Route
              path="/doc-editor"
              element={<DocEditorPage />}
            ></Route>
            <Route path="/flow" element={<FlowPage />}></Route>

          </Route>
          <Route path="/login" element={<LoginPage />}></Route>
        </Routes>
      </div>

      <Toaster position="top-center" />
    </>
  );
}
