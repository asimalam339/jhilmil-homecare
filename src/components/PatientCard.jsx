import Card from "./Card";

export default function PatientCard({ patient, onView }) {
  return (
    <Card className="patient-row">
      <div className="patient-left">
        <div className="patient-name">{patient.fullName}</div>
        <div className="patient-meta">{patient.typeOfCare} • Age {patient.age}</div>
      </div>
      <div className="patient-right">
        <div className="patient-next">Next: {patient.nextVisit}</div>
        <button className="btn btn-link" onClick={() => onView(patient)}>View</button>
      </div>
    </Card>
  );
}
