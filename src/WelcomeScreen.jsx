import { useGame } from "./GameContext";

export default function WelcomeScreen() {
  const { startGame } = useGame();

  return (
    <div className="welcome">
      <h1>Whack-a-Mole</h1>
      <p>A mole will pop up in one of the holes.</p>
      <p>Click it to score a point. It will then move to a new hole!</p>
      <button onClick={startGame}>Play</button>
    </div>
  );
}
