// One PEER mentor.
// props: mentor, onBook(mentor)
function MentorCard(props) {
  const mentor = props.mentor;

  // "Ava Reynolds" -> "AR"
  const parts = mentor.name.split(" ");
  const initials = parts[0][0] + parts[parts.length - 1][0];

  return (
    <div className="card vu-card h-100">
      <div className="card-body d-flex flex-column">
        <div className="d-flex align-items-center mb-3">
          <div className="vu-avatar">{initials}</div>
          <div>
            <h4 className="mb-0">{mentor.name}</h4>
            <div className="text-muted small">Computer Engineering &middot; Class of {mentor.classYear}</div>
          </div>
        </div>

        <p>{mentor.bio}</p>

        <div className="mb-2">
          <span className="vu-label">Tutors</span>
          {mentor.courses.map((code) => (
            <span className="badge vu-badge-category mr-1 mb-1" key={code}>{code}</span>
          ))}
        </div>
        <div className="mb-3 small">
          <span className="vu-label">Available</span>
          {mentor.days.join(" / ")} &middot; {mentor.times.join(", ")}
        </div>

        <button className="btn btn-primary mt-auto align-self-start" onClick={() => props.onBook(mentor)}>
          Book a session
        </button>
      </div>
    </div>
  );
}

export default MentorCard;
