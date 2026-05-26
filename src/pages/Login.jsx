import { useState } from "react";

export default function Login({ navigate, setUserData }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) { alert("Please fill in all fields."); return; }
    setUserData({ name: email.split("@")[0], email });
    navigate("account");
  };

  return (
    <div className="screen">
      <h1 className="screen-title">Signin to your<br />PopX account</h1>
      <p className="screen-sub">
        Lorem ipsum dolor sit amet,<br />
        consectetur adipiscing elit,
      </p>
      <div className="field">
        <label>Email Address</label>
        <input type="email" placeholder="Enter email address" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div className="field">
        <label>Password</label>
        <input type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      <div className="spacer" />
      <button className="btn-primary" onClick={handleLogin}>Login</button>
    </div>
  );
}
