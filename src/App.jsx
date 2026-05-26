import { useState } from "react";
import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AccountSettings from "./pages/AccountSettings";
import "./App.css";

export default function App() {
  const [screen, setScreen] = useState("welcome");
  const [userData, setUserData] = useState({ name: "Marry Doe", email: "Marry@Gmail.Com" });

  const navigate = (s) => setScreen(s);

  return (
    <div className="app-wrapper">
      <div className="phone-frame">
        {screen === "welcome" && <Welcome navigate={navigate} />}
        {screen === "login" && <Login navigate={navigate} setUserData={setUserData} />}
        {screen === "signup" && <Signup navigate={navigate} setUserData={setUserData} />}
        {screen === "account" && <AccountSettings userData={userData} />}
      </div>
    </div>
  );
}