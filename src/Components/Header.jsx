import React from "react";

export default function Header({ coins, coinsPerClick }) {
  return (
    <header className="text-center mb-4">
      <h1 className="fw-bold text-warning">🎰 Gaming</h1>
      <p className="lead">
        Coins: <span className="text-success">{coins}</span> | Coins per click:{" "}
        <span className="text-info">{coinsPerClick}</span>
      </p>
    </header>
  );
}
