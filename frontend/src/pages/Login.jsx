import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await API.post("/auth/login", { email, password });

      localStorage.setItem("token", res.data.token);

      // ✅ Show success message
      setSuccessMsg("Login Successful ✅");

      // ✅ Redirect after 2 seconds
      setTimeout(() => {
        navigate("/");
      }, 1000);

    } catch (err) {
      alert("Invalid email or password");
    }
  };

  return (
    <div>
      <h2>Login</h2>

      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input placeholder="Password" type="password" onChange={(e) => setPassword(e.target.value)} />

      <button onClick={login}>Login</button>

      {/* ✅ Success message */}
      {successMsg && <p style={{ color: "green" }}>{successMsg}</p>}
    </div>
  );
}
