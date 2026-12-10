// Advice Quorum page (Eva)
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

  // GET questions, most upvotes first
  function loadQuestions() {
    getData("/questions?_sort=upvotes&_order=desc", setQuestions, () => setError(true));
  }

  // Load once on page open
  useEffect(() => {
    getData("/questions?_sort=upvotes&_order=desc", setQuestions, () => setError(true));
  }, []);

  // Save upvote (+1/-1), then reload
  function vote(question, change) {
    sendData("PATCH", "/questions/" + question.id, { upvotes: question.upvotes + change },
      loadQuestions, () => setError(true));
  }

  // After a new question is posted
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

        {/* Form only shows when open */}
        {showForm ? <AskQuestionForm onAsked={handleAsked} onCancel={() => setShowForm(false)} /> : null}

        {questions.map((question) => (
          <QuestionCard key={question.id} question={question} onVote={vote} />
        ))}
      </div>
    </div>
  );
}

export default AdviceQuorum;
