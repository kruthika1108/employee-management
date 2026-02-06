import { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";

function Home() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [users, setUsers] = useState([]);

  const loadUsers = () => {
    fetch("http://localhost:3001/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  };

  const saveUser = () => {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    fetch("http://localhost:3001/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: name,
        email: email,
        password: password
      })
    }).then(() => {
      setName("");
      setEmail("");
      setPassword("");
      loadUsers();
    });
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <>
      <Header />

      <div style={{ padding: "20px", marginBottom: "70px" }}>
        <h2>User Registration</h2>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />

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

        <button onClick={saveUser}>Register</button>

        <hr />

        <h3>Registered Users</h3>
        <ul>
          {users.map((u) => (
            <li key={u.id}>
              {u.name} ({u.email})
            </li>
          ))}
        </ul>
      </div>

      <Footer />
    </>
  );
}

export default Home;
