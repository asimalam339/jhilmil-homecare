import { useState } from "react";
import services from "../data/services.json";
import ServiceCard from "../components/ServiceCard";
import { useNavigate } from "react-router-dom";

export default function Services() {
  const [category, setCategory] = useState("All");
  const navigate = useNavigate();
  const categories = ["All", "Popular", "Recommended"];

  const filtered = services.filter(s => category === "All" || s.category === category);

  return (
    <div className="container">
      <h1>Homecare Services</h1>

      <div className="tab-row">
        {categories.map(c => (
          <button key={c} className={`tab ${category === c ? "active" : ""}`} onClick={() => setCategory(c)}>
            {c}
          </button>
        ))}
      </div>

      <div className="services-grid">
        {filtered.map(s => (
          <ServiceCard key={s.id} service={s} onBook={(svc) => navigate("/booking", { state: { service: svc } })} />
        ))}
      </div>
    </div>
  );
}
