import { useState } from "react";
import { sendData } from "../api";
import { todayString, dayOfWeek } from "./dateHelpers";

// Form for booking a tutoring session with one mentor.
// props: mentor, appointments (to check for double-booking), onBooked(newAppointment), onCancel()
function BookingForm(props) {
  const mentor = props.mentor;

  // One state variable per form field (controlled inputs)
  const [studentName, setStudentName] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [course, setCourse] = useState(mentor.courses[0]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState(mentor.times[0]);
  const [notes, setNotes] = useState("");
  const [problem, setProblem] = useState(""); // validation message
  const [saving, setSaving] = useState(false);

  function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page

    // Check the form before sending anything to the database
    if (studentName.trim() === "" || studentEmail.trim() === "" || date === "") {
      setProblem("Please fill in your name, email and a date.");
      return;
    }
    if (date < todayString()) {
      setProblem("Pick a date that hasn't happened yet.");
      return;
    }
    if (!mentor.days.includes(dayOfWeek(date))) {
      setProblem(mentor.name + " tutors on " + mentor.days.join(" and ") + ". That date is a " + dayOfWeek(date) + ".");
      return;
    }
    const taken = props.appointments.some(
      (a) => a.mentorId === mentor.id && a.date === date && a.time === time
    );
    if (taken) {
      setProblem("That time is already booked. Try another time or day.");
      return;
    }

    setProblem("");
    setSaving(true);

    const newAppointment = {
      mentorId: mentor.id,
      studentName: studentName.trim(),
      studentEmail: studentEmail.trim(),
      course: course,
      date: date,
      time: time,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    // POST adds it to db.json. The response includes the new id.
    sendData("POST", "/appointments", newAppointment, (saved) => {
      setSaving(false);
      props.onBooked(saved);
    }, () => {
      setSaving(false);
      setProblem("Couldn't save. Is json-server running?");
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <p className="text-muted">
        {mentor.name} tutors {mentor.days.join(" / ")} at {mentor.times.join(", ")}.
      </p>

      <div className="form-row">
        <div className="form-group col-md-6">
          <label htmlFor="studentName">Your name</label>
          <input id="studentName" className="form-control" value={studentName}
            onChange={(e) => setStudentName(e.target.value)} />
        </div>
        <div className="form-group col-md-6">
          <label htmlFor="studentEmail">Villanova email</label>
          <input id="studentEmail" type="email" className="form-control" placeholder="you@villanova.edu"
            value={studentEmail} onChange={(e) => setStudentEmail(e.target.value)} />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group col-md-4">
          <label htmlFor="course">Course</label>
          <select id="course" className="form-control" value={course} onChange={(e) => setCourse(e.target.value)}>
            {mentor.courses.map((code) => (
              <option key={code} value={code}>{code}</option>
            ))}
          </select>
        </div>
        <div className="form-group col-md-4">
          <label htmlFor="date">Date</label>
          <input id="date" type="date" className="form-control" min={todayString()} value={date}
            onChange={(e) => setDate(e.target.value)} />
        </div>
        <div className="form-group col-md-4">
          <label htmlFor="time">Time</label>
          <select id="time" className="form-control" value={time} onChange={(e) => setTime(e.target.value)}>
            {mentor.times.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="notes">What do you want to work on? (optional)</label>
        <textarea id="notes" className="form-control" rows="2" value={notes}
          onChange={(e) => setNotes(e.target.value)} />
      </div>

      {problem !== "" ? <div className="alert alert-warning">{problem}</div> : null}

      <button type="submit" className="btn btn-primary mr-2" disabled={saving}>
        {saving ? "Booking..." : "Book session"}
      </button>
      <button type="button" className="btn btn-outline-secondary" onClick={props.onCancel}>
        Cancel
      </button>
    </form>
  );
}

export default BookingForm;
