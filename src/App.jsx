import { useState } from "react";
// Using a heart emoji as a placeholder
const heartEmoji = '❤️';

export default function App() {
  const [yesClicked, setYesClicked] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [noStyle, setNoStyle] = useState({});

  const moveNoButton = () => {
    const x = Math.random() * 300 - 150;
    const y = Math.random() * 300 - 150;
    setNoStyle({ transform: `translate(${x}px, ${y}px)` });
  };

  const handleYes = () => {
    setYesClicked(true);
    setTimeout(() => setShowLetter(true), 800);
  };

  return (
    <div className="container">
      <div className="card">
        {!yesClicked ? (
          <>
            <h1>Ishu, will you be my Valentine? 💖</h1>
            <p>You make my days brighter and my heart lighter 🌸</p>
            <div className="buttons">
              <button className="yes" onClick={handleYes}>Yes 💕</button>
              <button className="no" style={noStyle} onMouseEnter={moveNoButton}>No 😅</button>
            </div>
          </>
        ) : (
          <>
            <h1>YAYYYY ISHU 🥰💞</h1>
            <p>You just made my heart the happiest ever 💘</p>
          </>
        )}
      </div>

      {showLetter && (
        <div className="overlay">
          <div className="letter">
            <div className="heart-emoji">{heartEmoji}</div>
            <h2>My Dearest Ishu 💌</h2>
            <p>
              From your smile to the way you make everything feel warm and safe,
              you’ve become my favorite part of every day.
              <br /><br />
              Thank you for choosing me 💖
            </p>
            <button onClick={() => setShowLetter(false)}>Close ❌</button>
          </div>
        </div>
      )}

      <div className="hearts"></div>
    </div>
  );
}
