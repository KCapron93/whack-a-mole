import { createContext, useContext, useState } from "react";

const NUM_HOLES = 9;
const randomHole = () => Math.floor(Math.random() * NUM_HOLES);

const GameContext = createContext(null);

export function GameProvider({ children }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [moleIndex, setMoleIndex] = useState(randomHole());

  const startGame = () => {
    setScore(0);
    setMoleIndex(randomHole());
    setIsPlaying(true);
  };

  const restartGame = () => {
    setIsPlaying(false);
  };

  const whackMole = () => {
    setScore((prev) => prev + 1);
    setMoleIndex(randomHole());
  };

  const value = {
    isPlaying,
    score,
    moleIndex,
    numHoles: NUM_HOLES,
    startGame,
    restartGame,
    whackMole,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return context;
}
