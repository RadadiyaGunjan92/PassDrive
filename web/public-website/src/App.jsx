
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Header, Footer } from "@passdrive/shared-ui";

import Home from "./pages/Home";
import Packages from "./pages/Packages";
import About from "./pages/About";
import Contact from "./pages/Contact";

function NotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
      <h1 className="text-6xl font-bold text-racing">404</h1>

      <h2 className="mt-4 text-2xl font-bold text-racing">
        Page Not Found
      </h2>

      <p className="mt-3 text-gray-600">
        Sorry, the page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="mt-7 rounded-lg bg-racing px-6 py-3 font-semibold text-white transition hover:bg-racing-dark"
      >
        Back to Home
      </Link>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />

      {/* Sticky Call Button */}
      <a
        href="tel:02033717755"
        aria-label="Call PassDrive"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-gold px-5 py-4 font-semibold text-white shadow-xl transition hover:bg-gold-dark"
      >
        <span className="text-xl">☎</span>
        <span>Call Us</span>
      </a>
    </BrowserRouter>
  );
}

export default App;
