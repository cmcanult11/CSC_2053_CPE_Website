// Navy banner at the top of each section.
// props: title, subtitle
function PageBanner(props) {
  return (
    <section className="vu-banner">
      <div className="container">
        <h1>{props.title}</h1>
        <p className="vu-serif vu-banner-subtitle">{props.subtitle}</p>
      </div>
    </section>
  );
}

export default PageBanner;
