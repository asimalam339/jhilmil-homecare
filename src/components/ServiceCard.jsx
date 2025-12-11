import Card from "./Card";

export default function ServiceCard({ service, onBook }) {
  return (
    <Card className="service-card">
      <h3 className="service-title">{service.name}</h3>
      <p className="service-desc">{service.description}</p>
      <div className="service-meta">
        <span>{service.duration}</span>
        <span className="muted"> • {service.cost}</span>
      </div>
      <div style={{ marginTop: 10 }}>
        <button className="btn" onClick={() => onBook(service)}>Book This Service</button>
      </div>
    </Card>
  );
}
