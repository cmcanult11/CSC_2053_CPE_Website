// Footer shown on every page
function Footer(props) {
  function handleClick(event, id) {
    event.preventDefault();
    props.goTo(id);
  }

  return (
    <footer className="vu-footer">
      <div className="container">
        <div className="row">
          <div className="col-md-5 mb-4">
            <div className="vu-brand">
              NOVA <span className="vu-brand-accent">CpE</span> HUB
            </div>
            <p className="vu-serif vu-footer-tagline">Built by Wildcats, for Wildcats.</p>
          </div>

          <div className="col-md-3 mb-4">
            <h4 className="vu-footer-heading">Explore</h4>
            <ul className="list-unstyled">
              <li><a href="#curriculum" onClick={(e) => handleClick(e, "curriculum")}>Curriculum</a></li>
              <li><a href="#peers" onClick={(e) => handleClick(e, "peers")}>PEER Mentors</a></li>
              <li><a href="#advice" onClick={(e) => handleClick(e, "advice")}>Advice Quorum</a></li>
            </ul>
          </div>

          <div className="col-md-4 mb-4">
            <h4 className="vu-footer-heading">The Team</h4>
            <ul className="list-unstyled">
              <li>Christina McA'Nulty &middot; Curriculum</li>
              <li>Mikaela Antonia Oliver &middot; PEERs</li>
              <li>Eva Curanaj &middot; Advice Quorum</li>
            </ul>
          </div>
        </div>

        <p className="vu-footer-note">
          CSC 2053 Platform Based Computing student project. Not an official Villanova University website.
          The course plan comes from the Villanova University catalog (Computer Engineering, B.S.); professor
          profiles, PEER mentors, alumni and questions are sample data. Always confirm requirements with your advisor.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
