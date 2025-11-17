import React from "react";

const categories = [
  "All Tasks",
  "Completed",
  "Pending",
  "Deleted"
];

export default function Sidebar({ active, onSelect }) {
  return (
    <aside style={{
      width: 220,
      background: "#efefef",
      padding: 16,
      height: "100vh",
      boxSizing: "border-box",
      position: "fixed",
      left: 0,
      top: 0
    }}>
      <div style={{ marginBottom: 16, fontWeight: 700, color: "#333" }}>Lists</div>

      {categories.map((c) => (
        <div
          key={c}
          onClick={() => onSelect && onSelect(c)}
          style={{
            padding: "10px 12px",
            borderRadius: 8,
            marginBottom: 8,
            cursor: "pointer",
            background: active === c ? "#dfefff" : "transparent",
            color: "#333"
          }}
        >
          {c}
        </div>
      ))}
    </aside>
  );
}
