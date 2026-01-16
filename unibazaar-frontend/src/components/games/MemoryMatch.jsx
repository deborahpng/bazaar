import React, { useState, useEffect } from "react";
import "./Memory.css";

const icons = ["👟", "💻", "📚", "🎧", "🍕", "⌚"];
const initialDeck = [...icons, ...icons].sort(() => Math.random() - 0.5);

const MemoryMatch = () => {
  const [deck] = useState(initialDeck);
  const [flipped, setFlipped] = useState([]);
  const [solved, setSolved] = useState([]);

  const handleFlip = (index) => {
    if (flipped.length < 2 && !flipped.includes(index) && !solved.includes(index)) {
      setFlipped([...flipped, index]);
    }
  };

  useEffect(() => {
    if (flipped.length === 2) {
      if (deck[flipped[0]] === deck[flipped[1]]) {
        setSolved([...solved, ...flipped]);
      }
      setTimeout(() => setFlipped([]), 800);
    }
  }, [flipped, deck, solved]);

  return (
    <div className="memory-container">
      <h3>Solved: {solved.length / 2} / {icons.length}</h3>
      <div className="memory-grid">
        {deck.map((icon, i) => (
          <div 
            key={i} 
            className={`memory-card ${flipped.includes(i) || solved.includes(i) ? "flipped" : ""}`}
            onClick={() => handleFlip(i)}
          >
            {flipped.includes(i) || solved.includes(i) ? icon : "?"}
          </div>
        ))}
      </div>
      {solved.length === deck.length && <h2>You're a Genius! 🏆</h2>}
    </div>
  );
};

export default MemoryMatch;