import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { register } from "../../store/authSlice";

function Register() {
  const [lname, setLname] = useState("");
  const [fname, setFname] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [securityQuestion, setSecurityQuestion] = useState("");
  const [securityAnswer, setSecurityAnswer] = useState("");
  const users = useSelector((state) => state.auth.users);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password.length < 8) {
      setError("The password must contain at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!securityQuestion || !securityAnswer.trim()) {
      setError("Please select a security question and provide an answer.");
      return;
    }

    const emailExists = users.some(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (emailExists) {
      setError("An account with this email already exists.");
      return;
    }

    setError("");
    dispatch(
      register({
        nom: lname.trim(),
        prenom: fname.trim(),
        username: username.trim(),
        email: email.trim(),
        password,
        securityQuestion,
        securityAnswer: securityAnswer.trim(),
      })
    );
    navigate("/login");
  };

  return (
    <div className="auth-container">
      <h2>Sign Up</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit} className="auth-form">
        <div>
          <label htmlFor="nom">Last Name</label>
          <input
            id="nom"
            name="nom"
            value={lname}
            onChange={(e) => setLname(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="prenom">First Name</label>
          <input
            id="prenom"
            name="prenom"
            value={fname}
            onChange={(e) => setFname(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="username">Username</label>
          <input
            id="username"
            name="username"
            value={username}
            onChange={(e) => setUserName(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            type="password"
            name="confirmPassword"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="securityQuestion">Security Question</label>
          <select
            id="securityQuestion"
            name="securityQuestion"
            value={securityQuestion}
            onChange={(e) => setSecurityQuestion(e.target.value)}
            required
          >
            <option value="">Choose a security question</option>
            <option value="What was the name of your first school?">
              What was the name of your first school?
            </option>
            <option value="What is your favorite book?">
              What is your favorite book?
            </option>
            <option value="What was your childhood nickname?">
              What was your childhood nickname?
            </option>
            <option value="What is your favorite movie?">
              What is your favorite movie?
            </option>
          </select>
        </div>

        <div>
          <label htmlFor="securityAnswer">Security Answer</label>
          <input
            id="securityAnswer"
            type="text"
            name="securityAnswer"
            value={securityAnswer}
            onChange={(e) => setSecurityAnswer(e.target.value)}
            required
          />
        </div>

        <button type="submit">Sign Up</button>
      </form>

      <p>
        Already have an account? <Link to="/login">Log In</Link>
      </p>
    </div>
  );
}

export default Register;
