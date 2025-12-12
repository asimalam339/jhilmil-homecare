# Jhilmil Homecare – Homecare Service & Patient Dashboard
A clean and beginner-friendly React.js web application built for the Jhilmil Homecare Technical Assignment. This dashboard helps visualize and manage patients, services, and service bookings using mock JSON data, pure CSS styling, and simple React components.
##  Live Demo
https://jhilmil-homecare-nine.vercel.app/
##  Features
### Dashboard Overview
- Application title + tagline
- Summary cards for Active Patients, Upcoming Visits, and Total Bookings
- Preview of popular services
### Patients Module
- Displays patient list from JSON
- Search by patient name
- Filter patients by Status and Type of Care
- Simple patient detail modal showing Name, Age, Care Type, Next Visit, Caregiver, Status, and Notes
### Services Module
- Lists all services with Name, Description, Duration, and Cost
- Category filter: All, Popular, Recommended
- “Book This Service” navigates to Booking Page
### Booking Form
- Fields: Patient Name, Service, Date, Contact, Address
- Basic validation + success popup
- Booking stored in localStorage
- Redirects to My Bookings page
### My Bookings Page
- Shows list of stored bookings with Patient Name, Service, Visit Date, Contact, Booking Date, Status
## 🛠 Tech Stack
React.js, React Router DOM, Pure CSS, JSON Data, LocalStorage
## 📁 Project Structure
jhilmil-homecare/
src/
components/
Card.jsx
Modal.jsx
PatientCard.jsx
ServiceCard.jsx
Badge.jsx
pages/
Dashboard.jsx
Patients.jsx
Services.jsx
Booking.jsx
MyBookings.jsx
data/
patients.json
services.json
hooks/
useLocalStorage.js
styles/
global.css
App.jsx
main.jsx
## 🔧 Installation and Running
git clone https://github.com/asimalam339/jhilmil-homecare.git
npm install
npm run dev
Developer
Mohammad Asim Alam — React.js Developer | MERN Stack | UI Engineering
