import React, { useEffect } from "react";
import { getAccessToken } from "../Api/OrderApi";

function LoginPage({ setAccessToken }) {
  const login = () => {
    const apiKey = "7g2okmf477jvsjk5";
    const redirectUrl = "http://localhost:3000";
    window.location.href = `https://kite.zerodha.com/connect/login?api_key=${apiKey}&v=3&redirect_url=${redirectUrl}`;
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestToken = params.get("request_token");
    if (requestToken) {
      getAccessToken(requestToken).then(data => {
        setAccessToken(data.access_token);
      });
    }
  }, [setAccessToken]);

  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h1>Welcome to Trading App</h1>
      <button onClick={login}>Login with Zerodha</button>
    </div>
  );
}

export default LoginPage;
