import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Users from "./pages/Users";
import EditUser from "./pages/EditUser";

function App() {
  return (
    <div className="layout">

      <Sidebar />

      <div className="main">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/users" element={<Users />} />
          <Route path="/edit/:id" element={<EditUser />} />
        </Routes>
      </div>

    </div>
  );
}

export default App;
