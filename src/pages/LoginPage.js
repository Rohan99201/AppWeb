import React, { useState, useEffect } from "react";
import { logEvent, hashUserId, setUserId, setUserProperties, resetUserData } from "../utils/analytics";

export default function LoginPage({ navigate, setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  useEffect(() => {
    if (!window.hasFiredLoginScreen) {
      logEvent("custom_screen_view", {
        screen_name: "LoginPage",
        page_name: "Login Page",
      });
      window.hasFiredLoginScreen = true;
    }
  }, []);

  const handleLogin = () => {
    const userId = hashUserId(email);
    setUser({ email, id: userId, isLoggedIn: true });
    setUserId(userId);
    setUserProperties({ login_status: "logged_in" });

    logEvent("login", {
      screen_name: "LoginPage",
      page_name: "Login Page",
      user_id: userId,
      login_status: "logged_in",
    });

    navigate("HomePage");
  };

  return (
    <div style={{ textAlign: "center", marginTop: 50 }}>
      <h1>Login</h1>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        style={{ display: "block", margin: "10px auto", padding: 8 }}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        style={{ display: "block", margin: "10px auto", padding: 8 }}
      />
      <button onClick={handleLogin} style={{ padding: "10px 20px", marginTop: 10 }}>
        Login
      </button>
    </div>
  );
}
