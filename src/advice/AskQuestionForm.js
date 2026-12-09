import { useState } from "react";
import { sendData } from "../api";

// Form for asking a new question.
// props: onAsked() runs after the question is saved, onCancel() closes the form
function AskQuestionForm(props) {
  // One state variable per box. onChange updates it every time the user types.
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [author, setAuthor] = useState("");
  const [problem, setProblem] = useState("");

  function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page

    if (title.trim() === "") {
      setProblem("Please type your question.");
      return;
    }

    let name = author.trim();
    if (name === "") {
      name = "Anonymous";
    }

    const newQuestion = {
      title: title.trim(),
      details: details.trim(),
      author: name,
      upvotes: 0,
    };

    // POST adds the question to db.json
    sendData("POST", "/questions", newQuestion, props.onAsked,
      () => setProblem("Couldn't save. Is json-server running?"));
  }

  return (
    <div className="card vu-card mb-4">
      <div className="card-body">
        <h3>Ask the Quorum</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="questionTitle">Your question</label>
            <input id="questionTitle" className="form-control"
              placeholder="ex: Should I take Computer Networks or OS first?"
              value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>

          <div className="form-group">
            <label htmlFor="questionDetails">Details (optional)</label>
            <textarea id="questionDetails" className="form-control" rows="3"
              value={details} onChange={(e) => setDetails(e.target.value)} />
          </div>

          <div className="form-group">
            <label htmlFor="questionAuthor">Your name (leave blank to post anonymously)</label>
            <input id="questionAuthor" className="form-control"
              value={author} onChange={(e) => setAuthor(e.target.value)} />
          </div>

          {problem !== "" ? <div className="alert alert-warning">{problem}</div> : null}

          <button type="submit" className="btn btn-primary mr-2">Post question</button>
          <button type="button" className="btn btn-outline-secondary" onClick={props.onCancel}>Cancel</button>
        </form>
      </div>
    </div>
  );
}

export default AskQuestionForm;
