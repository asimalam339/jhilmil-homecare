import { useState } from "react";
import patientsData from "../data/patients.json";
import PatientCard from "../components/PatientCard";
import Modal from "../components/Modal";
import Badge from "../components/Badge";

export default function Patients() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [type, setType] = useState("All");
  const [selected, setSelected] = useState(null);

  const types = ["All", ...Array.from(new Set(patientsData.map(p => p.typeOfCare)))];
  const statuses = ["All", "Active", "Inactive"];

  const filtered = patientsData
    .filter(p => (status === "All" || p.status === status))
    .filter(p => (type === "All" || p.typeOfCare === type))
    .filter(p => p.fullName.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="container">
      <h1>Patient Management</h1>

      <div className="filters">
        <input placeholder="Search patients" value={search} onChange={e => setSearch(e.target.value)} />
        <select value={status} onChange={e => setStatus(e.target.value)}>
          {statuses.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={type} onChange={e => setType(e.target.value)}>
          {types.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <div style={{ marginTop: 12 }}>
        {filtered.length === 0 && <p className="muted">No patients found.</p>}
        {filtered.map(p => (
          <PatientCard key={p.id} patient={p} onView={(pt) => setSelected(pt)} />
        ))}
      </div>

      {selected && (
        <Modal onClose={() => setSelected(null)}>
          <h2>{selected.fullName}</h2>
          <p><strong>Type:</strong> {selected.typeOfCare}</p>
          <p><strong>Age:</strong> {selected.age}</p>
          <p><strong>Status:</strong> <Badge text={selected.status} /></p>
          <p><strong>Next Visit:</strong> {selected.nextVisit}</p>
          <p><strong>Caregiver:</strong> {selected.caregiver}</p>
          <div style={{ marginTop: 8 }}>
            <strong>Notes:</strong>
            <p className="muted">{selected.notes}</p>
          </div>
        </Modal>
      )}
    </div>
  );
}
