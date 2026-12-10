import { todayString, formatDate } from "./dateHelpers";

// Table of booked tutoring sessions.
// props: appointments, mentors, onCancel(id)
function Appointments(props) {
  if (props.appointments.length === 0) {
    return <p className="text-muted">No sessions booked yet. Pick a mentor above to book one.</p>;
  }

  // Look up a mentor's name from their id
  function mentorName(mentorId) {
    const mentor = props.mentors.find((m) => m.id === mentorId);
    return mentor ? mentor.name : "PEER mentor";
  }

  // Copy the array, then sort by date (strings like "2026-12-08" sort correctly)
  const sorted = [...props.appointments].sort((a, b) => (a.date > b.date ? 1 : -1));
  const today = todayString();

  return (
    <div className="table-responsive">
      <table className="table vu-table">
        <thead>
          <tr>
            <th scope="col">Date</th>
            <th scope="col">Time</th>
            <th scope="col">Course</th>
            <th scope="col">Mentor</th>
            <th scope="col">Student</th>
            <th scope="col"></th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((appointment) => (
            <tr key={appointment.id} className={appointment.date < today ? "text-muted" : ""}>
              <td>
                {formatDate(appointment.date)}
                {appointment.date < today ? <span className="badge badge-light ml-2">Past</span> : null}
              </td>
              <td>{appointment.time}</td>
              <td className="vu-code">{appointment.course}</td>
              <td>{mentorName(appointment.mentorId)}</td>
              <td>{appointment.studentName}</td>
              <td className="text-right">
                <button className="btn btn-sm btn-outline-danger" onClick={() => props.onCancel(appointment.id)}>
                  Cancel
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Appointments;
