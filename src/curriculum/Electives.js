// Elective recommendations.
// props: electives
function Electives(props) {
  return (
    <section className="mt-4">
      <h2 className="vu-section-title">Elective recommendations</h2>
      <p className="vu-lead">
        Approved technical electives for Computer Engineering, plus ethics courses that fit the major.
      </p>

      <div className="row">
        {props.electives.map((elective) => (
          <div className="col-md-6 col-lg-4 mb-4" key={elective.id}>
            <div className="card vu-card h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <span className="vu-code">{elective.code}</span>
                  <span className="badge vu-badge-category">{elective.track}</span>
                </div>
                <h4>{elective.title}</h4>
                <p className="mb-0">{elective.why}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Electives;
