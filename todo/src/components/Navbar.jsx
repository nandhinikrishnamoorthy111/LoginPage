import React from "react";

export default function Navbar({ username, onLogout }) {
  return (
    <div style={{
      height: 60,
      background: "#1f6feb",
      color: "white",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 16px",
      position: "sticky",
      top: 0,
      zIndex: 50
    }}>
      <div style={{ fontWeight: 700 }}>My To Do</div>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <div style={{ fontSize: 14 }}>Hi, {username}</div>
        <button onClick={onLogout} style={{
          background: "transparent", border: "1px solid rgba(255,255,255,0.25)",
          color: "white", padding: "6px 10px", borderRadius: 6, cursor: "pointer"
        }}>
          Logout
        </button>
      </div>
    </div>
  );
}
