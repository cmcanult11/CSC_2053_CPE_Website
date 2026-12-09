// Additional majors, minors and 5-year programs.
// props: programs
function Programs(props) {
  return (
    <section className="mt-4 mb-5">
      <h2 className="vu-section-title">Minors &amp; 5-year programs</h2>
      <div className="row">
        {props.programs.map((program) => (
          <div className="col-md-6 mb-4" key={program.id}>
            <div className="card vu-card h-100">
              <div className="card-body">
                <span className={program.type === "Minor" ? "badge vu-badge-category mb-2" : "badge vu-badge-gold mb-2"}>
                  {program.type}
                </span>
                <h4>{program.name}</h4>
                <p>{program.description}</p>
                <p className="mb-0 small"><strong>Good fit if:</strong> {program.fit}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Programs;
