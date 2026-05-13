import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import About from "./pages/About";
import Advisor from "./pages/Advisor";
import Team from "./pages/Team";
import Diagnosis from "./pages/Diagnosis";

function App() {
  return (
    <Router>
      <Navbar />

      <div className="bg-pink-50 min-h-screen">
        <Routes>
          {/* ✅ Diagnosis is now HOME */}
          <Route path="/" element={<Diagnosis />} />

          <Route path="/about" element={<About />} />
          <Route path="/advisor" element={<Advisor />} />
          <Route path="/team" element={<Team />} />

          {/* optional */}
          <Route path="/diagnosis" element={<Diagnosis />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;