import { useState } from "react";

export default function Signup({ navigate, setUserData }) {
  const [form, setForm] = useState({
    name: "", phone: "", email: "", password: "", company: "", isAgency: "yes",
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.password || !form.phone) {
      alert("Please fill all required fields.");
      return;
    }
    setUserData({ name: form.name, email: form.email });
    navigate("account");
  };

  return (
    <div className="screen">
      <h1 className="screen-title" style={{ marginBottom: "16px" }}>Create your<br />PopX account</h1>
      <div className="field">
        <label>Full Name*</label>
        <input type="text" name="name" placeholder="Marry Doe" value={form.name} onChange={handleChange} />
      </div>
      <div className="field">
        <label>Phone number*</label>
        <input type="tel" name="phone" placeholder="Marry Doe" value={form.phone} onChange={handleChange} />
      </div>
      <div className="field">
        <label>Email address*</label>
        <input type="email" name="email" placeholder="Marry Doe" value={form.email} onChange={handleChange} />
      </div>
      <div className="field">
        <label>Password *</label>
        <input type="password" name="password" placeholder="Marry Doe" value={form.password} onChange={handleChange} />
      </div>
      <div className="field">
        <label>Company name</label>
        <input type="text" name="company" placeholder="Marry Doe" value={form.company} onChange={handleChange} />
      </div>
      <div className="radio-group">
        <p className="radio-title">Are you an Agency?*</p>
        <div className="radio-options">
          <label><input type="radio" name="isAgency" value="yes" checked={form.isAgency === "yes"} onChange={handleChange} /> Yes</label>
          <label><input type="radio" name="isAgency" value="no" checked={form.isAgency === "no"} onChange={handleChange} /> No</label>
        </div>
      </div>
      <button className="btn-primary" onClick={handleSubmit}>Create Account</button>
    </div>
  );
}
