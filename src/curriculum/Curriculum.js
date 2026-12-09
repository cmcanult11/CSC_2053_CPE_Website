// Curriculum section - lead: Christina McA'Nulty
// Shows the CpE plan one year at a time, course + professor details,
// elective recommendations, and minors / 5-year programs.
import { useState, useEffect } from "react";
import { getData } from "../api";
import PageBanner from "../components/PageBanner";
import ApiError from "../components/ApiError";
import SemesterTable from "./SemesterTable";
import CourseDetail from "./CourseDetail";
import Electives from "./Electives";
import Programs from "./Programs";

const years = [
  { number: 1, label: "Freshman" },
  { number: 2, label: "Sophomore" },
  { number: 3, label: "Junior" },
  { number: 4, label: "Senior" },
];

function Curriculum() {
  const [year, setYear] = useState(1);
  const [fallCourses, setFallCourses] = useState([]);
  const [springCourses, setSpringCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [professor, setProfessor] = useState(null);
  const [electives, setElectives] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [error, setError] = useState(false);

  // Runs once when the page opens, like <body onload="getJoke()"> in jokes.html
  useEffect(() => {
    getData("/courses?year=1&semester=Fall", setFallCourses, () => setError(true));
    getData("/courses?year=1&semester=Spring", setSpringCourses, () => setError(true));
    getData("/electives", setElectives, () => setError(true));
    getData("/programs", setPrograms, () => setError(true));
  }, []);

  // GET one year's courses. The query string asks the API for just that semester,
  // ex: /courses?year=2&semester=Fall
  function showYear(yearNumber) {
    setYear(yearNumber);
    setSelectedCourse(null);
    getData("/courses?year=" + yearNumber + "&semester=Fall", setFallCourses, () => setError(true));
    getData("/courses?year=" + yearNumber + "&semester=Spring", setSpringCourses, () => setError(true));
  }

  // Show one course's details. If it has a professor, GET that professor by id, ex: /professors/4
  function selectCourse(course) {
    setSelectedCourse(course);
    setProfessor(null);
    if (course.professorId) {
      getData("/professors/" + course.professorId, setProfessor);
    }
  }

  return (
    <div>
      <PageBanner
        title="Curriculum"
        subtitle="All 131 credits of the Computer Engineering B.S., one semester at a time."
      />

      <div className="container py-4">
        {error ? <ApiError /> : null}

        {/* Year buttons */}
        <ul className="nav nav-pills vu-tabs mb-4">
          {years.map((y) => (
            <li className="nav-item" key={y.number}>
              <button
                className={year === y.number ? "nav-link active" : "nav-link"}
                onClick={() => showYear(y.number)}
              >
                {y.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Conditional rendering: details only show after a course is clicked */}
        {selectedCourse !== null ? (
          <CourseDetail course={selectedCourse} professor={professor} onClose={() => setSelectedCourse(null)} />
        ) : (
          <p className="text-muted">Click a course name to see its description and professor.</p>
        )}

        <div className="row">
          <div className="col-lg-6">
            <SemesterTable title="Fall" courses={fallCourses} onSelect={selectCourse} />
          </div>
          <div className="col-lg-6">
            <SemesterTable title="Spring" courses={springCourses} onSelect={selectCourse} />
          </div>
        </div>

        <Electives electives={electives} />
        <Programs programs={programs} />
      </div>
    </div>
  );
}

export default Curriculum;
