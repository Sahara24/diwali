import { useState } from "react";
import { Link } from "react-router-dom";

function Quiz() {
  const [answers, setAnswers] = useState({
    q1: "",
    q2: "",
    q3: "",
    q4: "",
    q5: "",
  });
  const [completedToken, setCompletedToken] = useState("");

  const handleChange = e => {
    const { name, value } = e.target;
    setAnswers(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    const token = (
      crypto?.randomUUID?.() || Math.random().toString(36).slice(2)
    )
      .split("-")
      .join("")
      .slice(0, 12)
      .toUpperCase();
    setCompletedToken(token);
    try {
      localStorage.setItem("diwali_quiz_token", token);
    } catch {}
  };

  return (
    <div
      className="form-wrapper"
      style={{ maxWidth: 760, margin: "2rem auto" }}
    >
      <div className="form-header">
        <h2 className="form-title">Diwali Quiz</h2>
        <p className="form-note">
          Answer the questions below and click complete.
        </p>
      </div>
      {!completedToken && (
        <form className="details-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-field span-2">
              <label htmlFor="q1">1) What is Diwali also known as?</label>
              <input
                id="q1"
                name="q1"
                type="text"
                value={answers.q1}
                onChange={handleChange}
                placeholder="e.g., Festival of Lights"
              />
            </div>

            <div className="form-field span-2">
              <label htmlFor="q2">
                2) Which deity is worshiped for prosperity during Diwali?
              </label>
              <input
                id="q2"
                name="q2"
                type="text"
                value={answers.q2}
                onChange={handleChange}
                placeholder="e.g., Goddess Lakshmi"
              />
            </div>

            <div className="form-field span-2">
              <label htmlFor="q3">
                3) What do people decorate their homes with on Diwali?
              </label>
              <input
                id="q3"
                name="q3"
                type="text"
                value={answers.q3}
                onChange={handleChange}
                placeholder="e.g., Diyas and Rangoli"
              />
            </div>

            <div className="form-field span-2">
              <label htmlFor="q4">
                4) What traditional sweet is commonly enjoyed?
              </label>
              <input
                id="q4"
                name="q4"
                type="text"
                value={answers.q4}
                onChange={handleChange}
                placeholder="e.g., Ladoo"
              />
            </div>

            <div className="form-field span-2">
              <label htmlFor="q5">
                5) Which epic is associated with Lord Rama's return celebrated
                on Diwali?
              </label>
              <input
                id="q5"
                name="q5"
                type="text"
                value={answers.q5}
                onChange={handleChange}
                placeholder="e.g., Ramayana"
              />
            </div>
          </div>
          <div className="form-actions">
            <button className="cta-button" type="submit">
              Complete quiz
            </button>
          </div>
        </form>
      )}
      {completedToken && (
        <div className="completion-card">
          <h3 className="form-title" style={{ marginTop: 0 }}>
            Thank you for taking the quiz! 🪔
          </h3>
          <p className="form-note">
            Here is your participation token. Please save it for reference.
          </p>
          <div className="token-box">{completedToken}</div>
          <p className="form-note">
            Results will be displayed on the home screen in 2 hours.
          </p>
          <div
            className="form-actions"
            style={{ justifyContent: "space-between" }}
          >
            <Link className="cta-button" to="/details">
              Edit address
            </Link>
            <Link className="cta-button" to="/">
              Go to home
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default Quiz;
