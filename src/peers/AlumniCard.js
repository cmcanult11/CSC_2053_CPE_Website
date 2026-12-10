import { useState } from "react";
import { sendData } from "../api";

// One alum, with a "request a coffee chat" button.
// props: alum
function AlumniCard(props) {
  const alum = props.alum;
  const [showForm, setShowForm] = useState(false);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const parts = alum.name.split(" ");
  const initials = parts[0][0] + parts[parts.length - 1][0];

  function sendRequest(event) {
    event.preventDefault();
    if (email.trim() === "") return;
    const request = { alumniId: alum.id, studentEmail: email.trim(), createdAt: new Date().toISOString() };
    sendData("POST", "/chatRequests", request, () => {
      setSent(true);
      setShowForm(false);
    });
  }

  // Decide what goes at the bottom of the card (conditional rendering)
  let action;
  if (!alum.openToChat) {
    action = <span className="text-muted small">Not taking chats right now</span>;
  } else if (sent) {
    action = <span className="vu-sent">&#10003; Request sent</span>;
  } else if (showForm) {
    action = (
      <form className="d-flex w-100" onSubmit={sendRequest}>
        <input type="email" className="form-control form-control-sm mr-2" placeholder="Your email"
          aria-label="Your email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button type="submit" className="btn btn-sm btn-primary">Send</button>
      </form>
    );
  } else {
    action = (
      <button className="btn btn-sm btn-outline-primary" onClick={() => setShowForm(true)}>
        Request a coffee chat
      </button>
    );
  }

  return (
    <div className="card vu-card h-100">
      <div className="card-body d-flex flex-column">
        <div className="d-flex align-items-center mb-3">
          <div className="vu-avatar vu-avatar-gold">{initials}</div>
          <div>
            <h4 className="mb-0">{alum.name} <span className="vu-class-year">'{String(alum.classYear).slice(2)}</span></h4>
            <div className="text-muted small">{alum.role} &middot; {alum.industry}</div>
          </div>
        </div>
        <div className="small mb-2"><span className="vu-label">Based in</span>{alum.location}</div>
        <div className="mb-3">
          <span className="vu-label">Ask me about</span>
          {alum.topics.map((topic) => (
            <span className="badge vu-badge-outline mr-1 mb-1" key={topic}>{topic}</span>
          ))}
        </div>
        <div className="mt-auto">{action}</div>
      </div>
    </div>
  );
}

export default AlumniCard;
