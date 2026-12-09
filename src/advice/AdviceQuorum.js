// Advice Quorum section - lead: Eva Curanaj
// Shows the most-asked questions and their answers, lets students ask
// new questions, and lets them upvote the questions they want answered.
import { useState, useEffect } from "react";
import { getData, sendData } from "../api";
import PageBanner from "../components/PageBanner";
import ApiError from "../components/ApiError";
import QuestionCard from "./QuestionCard";
import AskQuestionForm from "./AskQuestionForm";

function AdviceQuorum() {
  const [questions, setQuestions] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  // GET the questions, most upvotes first.
  // The API sorts them for us with a query string (?key=value&key=value), like the REST API slides.
  function loadQuestions() {
    getData("/questions?_sort=upvotes&_order=desc", setQuestions, () => setError(true));
  }

  // Runs once when the page opens, like <body onload="getJoke()"> in jokes.html
  useEffect(() => {
    getData("/questions?_sort=upvotes&_order=desc", setQuestions, () => setError(true));
  }, []);

  // change is 1 for an upvote, -1 to take an upvote back.
  // PATCH saves the new count, then we GET the list again so the screen matches the database.
  function vote(question, change) {
    sendData("PATCH", "/questions/" + question.id, { upvotes: question.upvotes + change },
      loadQuestions, () => setError(true));
  }

  // Runs after AskQuestionForm saves a new question
  function handleAsked() {
    setShowForm(false);
    setMessage("Thanks! Your question was posted. Upvotes move it up the list.");
    loadQuestions();
  }

  function openForm() {
    setShowForm(true);
    setMessage("");
  }

  return (
    <div>
      <PageBanner
        title="Advice Quorum"
        subtitle="The questions CpE students ask most, answered by PEERs, alumni and classmates."
      />

      <div className="container py-4">
        {error ? <ApiError /> : null}
        {message !== "" ? <div className="alert alert-success">{message}</div> : null}

        <div className="d-flex justify-content-between align-items-center flex-wrap">
          <h2 className="vu-section-title">Most asked questions</h2>
          {showForm ? null : (
            <button className="btn btn-primary" onClick={openForm}>Ask a question</button>
          )}
        </div>

        {/* Conditional rendering: the form only shows after "Ask a question" is clicked */}
        {showForm ? <AskQuestionForm onAsked={handleAsked} onCancel={() => setShowForm(false)} /> : null}

        {questions.map((question) => (
          <QuestionCard key={question.id} question={question} onVote={vote} />
        ))}
      </div>
    </div>
  );
}

export default AdviceQuorum;
