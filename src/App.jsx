import { GameProvider, useGame } from "./GameContext";
import WelcomeScreen from "./WelcomeScreen";
import GameScreen from "./GameScreen";

function Screen() {
  const { isPlaying } = useGame();
  return isPlaying ? <GameScreen /> : <WelcomeScreen />;
}

export default function App() {
  return (
    <GameProvider>
      <Screen />
    </GameProvider>
  );
}
