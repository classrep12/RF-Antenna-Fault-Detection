import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import ManualPrediction from "./pages/ManualPrediction";
import CSVPrediction from "./pages/CSVPrediction";
import About from "./pages/About";

function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col">

      <Navbar />

      <main className="flex-grow">

        <Routes>

          <Route path="/" element={<Home />} />

          <Route
            path="/manual"
            element={<ManualPrediction />}
          />

          <Route
            path="/csv"
            element={<CSVPrediction />}
          />

          <Route
            path="/about"
            element={<About />}
          />

        </Routes>

      </main>

      <Footer />

    </div>
  );
}

export default App;