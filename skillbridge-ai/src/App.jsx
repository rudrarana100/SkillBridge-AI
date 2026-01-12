import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Analyzer from "./pages/Analyzer";
import HowItWorks from "./pages/HowItWorks";
import WhyGemini from "./pages/WhyGemini";
import About from "./pages/About";
import Roadmap from "./pages/Roadmap";


export default function App() {
  return (
    <>
      <nav className="nav">
        <h2>SkillBridge AI</h2>
        <div>
          <Link to="/">Home</Link>
          <Link to="/analyzer">Analyzer</Link>
          <Link to="/how-it-works">How It Works</Link>
          <Link to="/why-gemini">Why Gemini</Link>
          <Link to="/about">About</Link>
          <Link to="/roadmap">Roadmap</Link>

        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/analyzer" element={<Analyzer />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/why-gemini" element={<WhyGemini />} />
        <Route path="/about" element={<About />} />
        <Route path="/roadmap" element={<Roadmap />} />
      </Routes>
    </>
  );
}
