import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import Services from "./pages/Services";
import Booking from "./pages/Booking";
import MyBookings from "./pages/MyBookings";

export default function App() {
  return (
    <BrowserRouter>
      <header className="site-header">
        <div className="site-header-inner">
          <div className="brand">
            <div className="brand-icon">🏥</div>
            <div className="brand-text">
              <div className="brand-title">Jhilmil Homecare Dashboard</div>
              <div className="brand-sub">Compassionate Care, Seamlessly Managed.</div>
            </div>
          </div>

          <nav className="main-nav">
            <Link to="/" className="nav-link">Dashboard</Link>
            <Link to="/patients" className="nav-link">Patients</Link>
            <Link to="/services" className="nav-link">Services</Link>
            <Link to="/my-bookings" className="nav-link">My Bookings</Link>
          </nav>
        </div>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/patients" element={<Patients />} />
          <Route path="/services" element={<Services />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/my-bookings" element={<MyBookings />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
