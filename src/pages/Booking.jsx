import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import services from "../data/services.json";

export default function Booking() {
  const location = useLocation();
  const navigate = useNavigate();
  const defaultService = location.state?.service;

  const [form, setForm] = useState({
    patientName: "",
    serviceId: defaultService?.id || "",
    visitDate: "",
    contact: "",
    address: "",
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !form.patientName ||
      !form.serviceId ||
      !form.visitDate ||
      !form.contact ||
      !form.address
    ) {
      alert("Please fill all fields");
      return;
    }

    const booking = {
      id: Date.now(),
      patientName: form.patientName,
      serviceId: form.serviceId,
      serviceName: services.find((s) => s.id === form.serviceId)?.name || "",
      visitDate: form.visitDate,
      contact: form.contact,
      address: form.address,
      dateCreated: new Date().toLocaleDateString(),
    };

   
    const existing = JSON.parse(localStorage.getItem("bookings") || "[]");
    existing.push(booking);
    localStorage.setItem("bookings", JSON.stringify(existing));

    alert("Booking submitted successfully!");

    navigate("/my-bookings");
  }

  return (
    <div className="container">
      <h1>Book a Service</h1>

      <form className="form-card" onSubmit={handleSubmit}>
        <label>Patient Name</label>
        <input
          name="patientName"
          value={form.patientName}
          onChange={handleChange}
        />

        <label>Service</label>
        <select
          name="serviceId"
          value={form.serviceId}
          onChange={handleChange}
        >
          <option value="">Select Service</option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name} ({s.cost})
            </option>
          ))}
        </select>

        <label>Preferred Visit Date</label>
        <input
          type="date"
          name="visitDate"
          value={form.visitDate}
          onChange={handleChange}
        />

        <label>Contact Number</label>
        <input
          name="contact"
          value={form.contact}
          onChange={handleChange}
        />

        <label>Address</label>
        <textarea
          name="address"
          rows="3"
          value={form.address}
          onChange={handleChange}
        ></textarea>

        <div style={{ marginTop: "15px", display: "flex", gap: "10px" }}>
          <button className="btn" type="submit">Submit Booking</button>
          <button
            className="btn btn-secondary"
            type="button"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
