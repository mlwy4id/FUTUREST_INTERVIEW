import { Routes, Route, Link } from "react-router-dom";
import SoalSatu from "./pages/S1";
import SoalDua from "./pages/S2";

export default function App() {
  return (
    <div className="p-4">
      <Routes>
        <Route path="/one" element={<SoalSatu />} />
        <Route path="/two" element={<SoalDua />} />
      </Routes>
    </div>
  );
}
