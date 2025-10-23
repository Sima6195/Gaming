import React from "react";

export default function Footer({ onReset }) {
  return (
    <footer className="mt-5 text-center">
      <button className="btn btn-danger" onClick={onReset}>
        👾 Reset Progress
      </button>
      <p className="mt-3 text-muted">Made with using React & Bootstrap</p>
    </footer>
  );
}
