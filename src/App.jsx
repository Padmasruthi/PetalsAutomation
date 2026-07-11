import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./styles/Global.css";
import Navbar from "./pages/Navbar";
import LandingPage from "./pages/Landing";
import AboutUsPage from "./pages/AboutUs";
import ContactUsPage from "./pages/ContactUs";
import Footer from "./pages/Footer";

function App() {
  return (
    <Router>
      <main className="ptl-wrapper-core relative min-h-screen overflow-x-hidden">
        <div className="ptl-bg-grid-mesh fixed inset-0 pointer-events-none z-0" />

        <Navbar />

        <div className="relative z-10 pt-35 sm:pt-36 lg:pt-15">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/about-us" element={<AboutUsPage />} />
            <Route path="/contact-us" element={<ContactUsPage />} />
            <Route path="*" element={<LandingPage />} />
          </Routes>
        </div>

        <Footer />
      </main>
    </Router>
  );
}

export default App;
