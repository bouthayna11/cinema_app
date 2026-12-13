import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function ForgotPassword() {
  const navigate = useNavigate();
  const users = useSelector((state) => state.auth.users);

  const [email, setEmail] = useState("");
  const [answer, setAnswer] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const handleEmailSubmit = (e) => {
    e.preventDefault();

    const foundUser = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );

    if (!foundUser) {
      setError("Email not found.");
      return;
    }

    if (!foundUser.securityQuestion || !foundUser.securityAnswer) {
      setError("No security question found for this account.");
      return;
    }

    setUser(foundUser);
    setError("");
  };

  const handleAnswerSubmit = (e) => {
    e.preventDefault();

    if (
      answer.trim().toLowerCase() ===
      user.securityAnswer.trim().toLowerCase()
    ) {
      navigate("/reset-password", {
        state: { email: user.email },
      });
    } else {
      setError("Incorrect answer. Please try again.");
    }
  };

  return (
    <div className="forgot-container">
      <h2>Forgot Password?</h2>
      <p>Enter your email to recover your account.</p>

      {!user ? (
        <form onSubmit={handleEmailSubmit}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit">Continue</button>
        </form>
      ) : (
        <form onSubmit={handleAnswerSubmit}>
          <p>{user.securityQuestion}</p>

          <input
            type="text"
            placeholder="Your answer"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            required
          />

          <button type="submit">Verify Answer</button>
        </form>
      )}

      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default ForgotPassword;
