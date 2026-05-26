export default function Welcome({ navigate }) {
  return (
    <div className="screen" style={{ justifyContent: "flex-end", paddingBottom: "28px" }}>
      <h1 className="welcome-title">Welcome to PopX</h1>
      <p className="welcome-sub">
        Lorem ipsum dolor sit amet,<br />
        consectetur adipiscing elit,
      </p>
      <button className="btn-primary" onClick={() => navigate("signup")}>
        Create Account
      </button>
      <button className="btn-secondary" onClick={() => navigate("login")}>
        Already Registered? Login
      </button>
    </div>
  );
}
