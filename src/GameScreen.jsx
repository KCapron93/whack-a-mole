import { useGame } from "./GameContext";
import Hole from "./Hole";

export default function GameScreen() {
  const { score, numHoles, restartGame } = useGame();

  const holes = Array.from({ length: numHoles }, (_, i) => i);

  return (
    <div className="game">
      <div className="header">
        <h2>Score: {score}</h2>
        <button onClick={restartGame}>Restart</button>
      </div>
      <div className="board">
        {holes.map((i) => (
          <Hole key={i} index={i} />
        ))}
      </div>
    </div>
  );
}
