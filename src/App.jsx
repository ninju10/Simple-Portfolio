import { BrowserRouter, Route, Routes } from "react-router-dom";
import { SoundProvider } from "./context/SoundContext";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <SoundProvider>
      <BrowserRouter>
        <Routes>
          <Route index element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </SoundProvider>
  );
}

export default App;
