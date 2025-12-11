import Card from "../components/Card";
import { Link } from "react-router-dom";
import services from "../data/services.json";
import patients from "../data/patients.json";
import useLocalStorage from "../hooks/useLocalStorage";

export default function Dashboard() {
  const [bookings] = useLocalStorage("jhilmil_bookings", []);
  const activeCount = patients.filter(p => p.status === "Active").length;
  const popular = services.filter(s => s.category === "Popular").slice(0, 3);

  return (
    <div className="container">
      <div className="center">
        <h1 className="big-title">Jhilmil Homecare Dashboard</h1>
        <p className="lead">Your trusted homecare partner</p>
      </div>

      <div className="grid-3">
        <Card>
          <h3>Total Active Patients</h3>
          <div className="large-number">{activeCount}</div>
          <div className="card-foot">
            <Link to="/patients" className="btn btn-link">View All</Link>
          </div>
        </Card>

        <Card>
          <h3>Upcoming Visits</h3>
          <div className="large-number">—</div>
        </Card>

        <Card>
          <h3>Total Bookings</h3>
          <div className="large-number">{bookings.length}</div>
          <div className="card-foot">
            <Link to="/my-bookings" className="btn btn-link">View Bookings</Link>
          </div>
        </Card>
      </div>

      <div style={{ marginTop: 20 }}>
        <Card>
          <h3>Popular Services</h3>
          <div className="service-list">
            {popular.map(s => (
              <div key={s.id} className="mini-service">
                <div className="mini-title">{s.name}</div>
                <div className="mini-meta">{s.duration} • {s.cost}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 10 }}>
            <Link to="/services" className="btn">Explore All Services</Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
