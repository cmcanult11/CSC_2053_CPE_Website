// Details for the course that was clicked.
// props: course, professor (null if the course has none), onClose()
function CourseDetail(props) {
  const course = props.course;
  const professor = props.professor;

  return (
    <div className="card vu-card mb-4">
      <div className="card-header vu-card-header d-flex justify-content-between align-items-center">
        <span>{course.code} &middot; {course.title}</span>
        <button className="btn btn-sm btn-light" onClick={props.onClose}>Close</button>
      </div>
      <div className="card-body">
        <p><strong>{course.credits} credits.</strong> {course.description}</p>

        {course.tip ? (
          <div className="vu-callout mb-3">
            <strong>PEER tip:</strong> {course.tip}
          </div>
        ) : null}

        {professor !== null ? (
          <div className="vu-professor">
            <h5 className="mb-0">
              {professor.name}{" "}
              {professor.sample ? <span className="badge vu-badge-outline">Sample profile</span> : null}
            </h5>
            <div className="text-muted small mb-2">{professor.title} &middot; {professor.areas}</div>
            <p className="mb-1">{professor.about}</p>
            <div className="small"><strong>Office hours:</strong> {professor.officeHours}</div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default CourseDetail;
