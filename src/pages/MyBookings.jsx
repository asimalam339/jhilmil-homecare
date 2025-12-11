import useLocalStorage from "../hooks/useLocalStorage";

export default function MyBookings() {
  const [bookings] = useLocalStorage("jhilmil_bookings", []);

  return (
    <div className="container">
      <h1>My Bookings</h1>

      {bookings.length === 0 ? (
        <div className="card">
          <p className="muted">No bookings yet. Use Services to create one.</p>
        </div>
      ) : (
        <table className="bookings-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Service</th>
              <th>Preferred Date</th>
              <th>Contact</th>
              <th>Booking Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map(b => (
              <tr key={b.id}>
                <td>{b.patientName}</td>
                <td>{b.serviceName}</td>
                <td>{b.visitDate}</td>
                <td>{b.contact}</td>
                <td>{b.bookingDate}</td>
                <td>{b.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
