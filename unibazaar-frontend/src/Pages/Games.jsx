import React, { useState } from "react";
import SnakeGame from "../components/games/SnakeGame";
import MemoryMatch from "../components/games/MemoryMatch";
import "./Games.css";

const Games = () => {
  const [activeGame, setActiveGame] = useState(null);

  return (
    <div className="games-page">
      <div className="games-header">
        <h1>UniBazaar Arcade 🕹️</h1>
        {activeGame && (
          <button className="back-btn" onClick={() => setActiveGame(null)}>
            Exit Game
          </button>
        )}
      </div>

      {!activeGame ? (
        <div className="game-selection-grid">
          <div className="game-card" onClick={() => setActiveGame("snake")}>
            <div className="game-icon">🐍</div>
            <h3>Classic Snake</h3>
            <p>Don't hit the walls!</p>
          </div>

          <div className="game-card" onClick={() => setActiveGame("memory")}>
            <div className="game-icon">🧠</div>
            <h3>Memory Match</h3>
            <p>Find the pairs.</p>
          </div>
        </div>
      ) : (
        <div className="active-game-viewport">
          {activeGame === "snake" && <SnakeGame />}
          {activeGame === "memory" && <MemoryMatch />}
        </div>
      )}
    </div>
  );
};

export default Games;