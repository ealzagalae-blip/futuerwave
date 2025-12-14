import React from "react";

export function Button({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{ padding: "0.5rem 1rem", borderRadius: 6 }}
    >
      {children}
    </button>
  );
}
