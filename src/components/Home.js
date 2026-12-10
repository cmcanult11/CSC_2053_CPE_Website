// Home page: a welcome banner and the curriculum card.
// props: goTo(page) switches to another section

const features = [
  {
    page: "curriculum",
    label: "Semester by semester",
    title: "Curriculum",
    text: "Every course in the CpE plan, who teaches it, elective picks and minors that pair well.",
    button: "View the curriculum",
  },
  { page: "peers", 
    label: "Tutoring & networking", 
    title: "PEERs", 
    text: "Meet the PEER mentors, book a tutoring session, and see which alumni are open to talk.", 
    button: "Meet the PEERs" 
  },
  {
    page: "advice",
    label: "Ask anything",
    title: "Advice Quorum",
    text: "The most-asked CpE questions and answers. Ask your own and upvote the ones you need answered.",
    button: "Open the Quorum",
  },
];

function Home(props) {
  return (
    <div>
      <section className="vu-hero">
        <div className="container">
          <p className="vu-eyebrow">Villanova Computer Engineering</p>
          <h1 className="vu-hero-title">Your CpE home base</h1>
          <p className="vu-serif vu-hero-subtitle">
            Plan your semesters and explore the courses, electives, and minors
            in Villanova&apos;s Computer Engineering program.
          </p>
          <button
            className="btn btn-light btn-lg mr-3 mb-2"
            onClick={() => props.goTo("curriculum")}
          >
            Plan my semesters
          </button>
          <button
          className="btn btn-light btn-lg mb-2"
          onClick={() => props.goTo("advice")}
          >
              Ask a Question
          </button>
        </div>
      </section>

      <div className="container py-4">
        <h2 className="vu-section-title">Explore</h2>
        <div className="row mb-4">
          {features.map((feature) => (
            <div className="col-lg-4 col-md-6 mb-4" key={feature.page}>
              <div className="card vu-card h-100">
                <div className="card-body d-flex flex-column">
                  <p className="vu-eyebrow vu-eyebrow-dark">{feature.label}</p>
                  <h3>{feature.title}</h3>
                  <p className="flex-grow-1">{feature.text}</p>
                  <button
                    className="btn btn-primary align-self-start"
                    onClick={() => props.goTo(feature.page)}
                  >
                    {feature.button}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;