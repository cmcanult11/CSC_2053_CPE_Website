// PEERs section - lead: Mikaela Antonia Oliver
// Current CpE PEER mentors, tutoring appointments, and the alumni network.
import { useState, useEffect } from "react";
import { getData, sendData } from "../api";
import PageBanner from "../components/PageBanner";
import ApiError from "../components/ApiError";
import Modal from "../components/Modal";
import MentorCard from "./MentorCard";
import BookingForm from "./BookingForm";
import Appointments from "./Appointments";
import AlumniCard from "./AlumniCard";
import { formatDate } from "./dateHelpers";

function Peers() {
  const [mentors, setMentors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [alumni, setAlumni] = useState([]);
  const [search, setSearch] = useState("");
  const [bookingMentor, setBookingMentor] = useState(null); // mentor in the booking pop-up
  const [message, setMessage] = useState(""); // green success message
  const [error, setError] = useState(false);

  useEffect(() => {
    function fail() {
      setError(true);
    }
    getData("/mentors", setMentors, fail);
    getData("/appointments?_sort=date&_order=asc", setAppointments, fail);
    getData("/alumni", setAlumni, fail);
  }, []);

  // Runs after BookingForm saves a new appointment to the database
  // (prev) => ... means "start from the latest list", safer inside API callbacks
  function handleBooked(newAppointment) {
    setAppointments((prev) => [...prev, newAppointment]);
    setMessage(
      "You're booked with " + bookingMentor.name + " on " + formatDate(newAppointment.date) +
      " at " + newAppointment.time + " for " + newAppointment.course + "."
    );
    setBookingMentor(null);
  }

  function cancelAppointment(id) {
    sendData("DELETE", "/appointments/" + id, {}, () => {
      setAppointments((prev) => prev.filter((a) => a.id !== id));
      setMessage("Appointment cancelled.");
    }, () => setError(true));
  }

  // Search by mentor name or course code, ignoring upper/lower case and spaces
  const searchText = search.toLowerCase().replace(/\s/g, "");
  const shownMentors = mentors.filter((mentor) => {
    if (searchText === "") return true;
    const inName = mentor.name.toLowerCase().replace(/\s/g, "").includes(searchText);
    const inCourses = mentor.courses.some((code) => code.toLowerCase().replace(/\s/g, "").includes(searchText));
    return inName || inCourses;
  });

  return (
    <div>
      <PageBanner
        title="PEERs"
        subtitle="Upper-class CpE mentors who have taken your classes, plus alumni who are happy to talk."
      />

      <div className="container py-4">
        {error ? <ApiError /> : null}
        {message !== "" ? (
          <div className="alert alert-success d-flex justify-content-between align-items-center" role="alert">
            <span>{message}</span>
            <button type="button" className="close" aria-label="Close" onClick={() => setMessage("")}>
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
        ) : null}

        <h2 className="vu-section-title">Find a PEER mentor</h2>
        <div className="form-group vu-search">
          <label htmlFor="mentorSearch" className="sr-only">Search mentors</label>
          <input
            id="mentorSearch"
            type="text"
            className="form-control"
            placeholder="Search by course (ex: ECE 3170) or by name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="row">
          {shownMentors.map((mentor) => (
            <div className="col-md-6 col-lg-4 mb-4" key={mentor.id}>
              <MentorCard mentor={mentor} onBook={setBookingMentor} />
            </div>
          ))}
        </div>
        {shownMentors.length === 0 && mentors.length > 0 ? (
          <p className="text-muted">No mentors match "{search}". Try a course code like ECE 2030.</p>
        ) : null}

        <h2 className="vu-section-title mt-4">Booked tutoring sessions</h2>
        <Appointments appointments={appointments} mentors={mentors} onCancel={cancelAppointment} />

        <h2 className="vu-section-title mt-5">Alumni network</h2>
        <p className="vu-lead">CpE grads who volunteered to answer questions about jobs, grad school and life after Villanova.</p>
        <div className="row mb-5">
          {alumni.map((alum) => (
            <div className="col-md-6 col-lg-4 mb-4" key={alum.id}>
              <AlumniCard alum={alum} />
            </div>
          ))}
        </div>
      </div>

      {bookingMentor !== null ? (
        <Modal title={"Book a session with " + bookingMentor.name} onClose={() => setBookingMentor(null)}>
          <BookingForm
            mentor={bookingMentor}
            appointments={appointments}
            onBooked={handleBooked}
            onCancel={() => setBookingMentor(null)}
          />
        </Modal>
      ) : null}
    </div>
  );
}

export default Peers;
