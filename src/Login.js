import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const loginUser = () => {
    fetch("http://localhost:3001/users")
      .then(res => res.json())
      .then(data => {
        const user = data.find(
          u => u.email === email && u.password === password
        );

        if (user) {
          alert("Login successful");
          navigate("/home");
        } else {
          alert("Invalid email or password");
        }
      });
  };

  return (
    <>
      <Header />

      <div style={{ padding: "20px", marginBottom: "70px" }}>
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />

        <button onClick={loginUser}>Login</button>
      </div>

      <Footer />
    </>
  );
}

export default Login;

