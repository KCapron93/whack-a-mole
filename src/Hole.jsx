import { useGame } from "./GameContext";

export default function Hole({ index }) {
  const { moleIndex, whackMole } = useGame();
  const hasMole = index === moleIndex;

  return (
    <div className="hole">
      {hasMole && (
        <button
          className="mole"
          onClick={whackMole}
          aria-label="Whack the mole"
        />
      )}
    </div>
  );
}
