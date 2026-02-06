import { useState } from "react";

function App() {
  const [page, setPage] = useState("login");

  return (
    <div style={styles.app}>

      {/* HEADER */}
      <header style={styles.header}>
        <h2>My App</h2>
        <p>User Portal</p>
      </header>

      {/* MAIN CONTENT */}
      <main style={styles.main}>

        {/* Top Tabs */}
        <div style={styles.tabs}>
          <span
            style={page === "login" ? styles.activeTab : styles.tab}
            onClick={() => setPage("login")}
          >
            Login
          </span>

          <span
            style={page === "register" ? styles.activeTab : styles.tab}
            onClick={() => setPage("register")}
          >
            Register
          </span>
        </div>

        {/* Forms */}
        <div style={styles.formBox}>
          {page === "login" ? <Login /> : <Register />}
        </div>
      </main>

      {/* FOOTER */}
      <footer style={styles.footer}>
        © 2026 My App. All rights reserved.
      </footer>
    </div>
  );
}

/* LOGIN FORM */
function Login() {
  return (
    <>
      <h3>Login</h3>
      <input style={styles.input} type="email" placeholder="Email" />
      <input style={styles.input} type="password" placeholder="Password" />
      <button style={styles.button}>Login</button>
    </>
  );
}

/* REGISTER FORM */
function Register() {
  return (
    <>
      <h3>Register</h3>
      <input style={styles.input} type="text" placeholder="Name" />
      <input style={styles.input} type="email" placeholder="Email" />
      <input style={styles.input} type="password" placeholder="Password" />
      <button style={styles.button}>Register</button>
    </>
  );
}

/* STYLES */
const styles = {
  app: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    fontFamily: "Arial"
  },
  header: {
    background: "#222",
    color: "#fff",
    padding: "15px",
    textAlign: "center"
  },
  main: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center"
  },
  tabs: {
    display: "flex",
    gap: "20px",
    marginBottom: "20px",
    cursor: "pointer"
  },
  tab: {
    padding: "8px 16px",
    borderBottom: "2px solid transparent"
  },
  activeTab: {
    padding: "8px 16px",
    borderBottom: "2px solid black",
    fontWeight: "bold"
  },
  formBox: {
    width: "300px",
    padding: "20px",
    boxShadow: "0 0 10px #ccc",
    borderRadius: "8px",
    textAlign: "center"
  },
  input: {
    width: "100%",
    padding: "8px",
    margin: "8px 0"
  },
  button: {
    width: "100%",
    padding: "8px",
    marginTop: "10px",
    background: "black",
    color: "white",
    border: "none",
    cursor: "pointer"
  },
  footer: {
    background: "#f1f1f1",
    padding: "10px",
    textAlign: "center",
    fontSize: "14px"
  }
};

export default App;
