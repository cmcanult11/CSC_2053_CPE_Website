// One semester of courses as a Bootstrap table.
// props: title, courses, onSelect(course)
function SemesterTable(props) {
  // Add up the credits with a for loop
  let credits = 0;
  for (let i = 0; i < props.courses.length; i++) {
    credits = credits + props.courses[i].credits;
  }

  return (
    <div className="card vu-card mb-4">
      <div className="card-header vu-card-header d-flex justify-content-between">
        <span>{props.title}</span>
        <span>{credits} credits</span>
      </div>
      <table className="table table-hover mb-0 vu-table">
        <thead>
          <tr>
            <th scope="col">Course</th>
            <th scope="col">Title</th>
            <th scope="col" className="text-right">Credits</th>
          </tr>
        </thead>
        <tbody>
          {props.courses.map((course) => (
            <tr key={course.id}>
              <td className="vu-code">{course.code}</td>
              <td>
                <button className="btn btn-link vu-course-link" onClick={() => props.onSelect(course)}>
                  {course.title}
                </button>
              </td>
              <td className="text-right">{course.credits}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SemesterTable;
