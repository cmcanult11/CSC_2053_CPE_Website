import { useState } from "react";
import { getData } from "../api";

// One question with an upvote button and its answers.
// Like the Likes example from class, each card keeps its own state.
// props: question, onVote(question, change)
function QuestionCard(props) {
  const q = props.question;
  const [voted, setVoted] = useState(false); // did this visitor upvote it?
  const [showAnswers, setShowAnswers] = useState(false);
  const [answers, setAnswers] = useState([]);

  // Click once to upvote, click again to take it back
  function handleVote() {
    if (voted) {
      props.onVote(q, -1);
    } else {
      props.onVote(q, 1);
    }
    setVoted(!voted);
  }

  function toggleAnswers() {
    if (!showAnswers) {
      // GET only this question's answers with a query string, ex: /answers?questionId=3
      getData("/answers?questionId=" + q.id, setAnswers);
    }
    setShowAnswers(!showAnswers);
  }

  return (
    <div className="card vu-card vu-question mb-3">
      <div className="card-body d-flex">
        <div className="vu-vote">
          <button
            className={voted ? "vu-vote-btn vu-voted" : "vu-vote-btn"}
            onClick={handleVote}
            aria-label={voted ? "Remove upvote" : "Upvote"}
          >
            &#9650;
          </button>
          <div className="vu-vote-count">{q.upvotes}</div>
        </div>

        <div className="flex-grow-1">
          <button className="btn btn-link vu-question-title" onClick={toggleAnswers}>
            {q.title}
          </button>
          {q.details !== "" ? <p className="mb-2">{q.details}</p> : null}

          <div className="vu-meta">
            Asked by {q.author} &middot;{" "}
            <button className="btn btn-link vu-meta-link" onClick={toggleAnswers}>
              {showAnswers ? "Hide answers" : "Show answers"}
            </button>
          </div>

          {showAnswers ? (
            <div className="vu-answers">
              {answers.length === 0 ? <p className="text-muted mb-0">No answers yet.</p> : null}
              {answers.map((answer) => (
                <div className="vu-answer" key={answer.id}>
                  <p className="mb-1">{answer.text}</p>
                  <div className="vu-meta">
                    {answer.author}{" "}
                    <span className={answer.role === "PEER Mentor" ? "badge vu-badge-peer" : "badge vu-badge-outline"}>
                      {answer.role}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default QuestionCard;
