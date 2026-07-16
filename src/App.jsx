import './App.css';
import { useState, useEffect } from 'react';
import Header from './components/Header';
import ScoreBoard from './components/ScoreBoard';
import GameBoard from './components/GameBoard';
import Controls from './components/Controls';
import GameOver from './components/GameOver';

function App() {
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(60);
  const [shipPosition, setShipPosition] = useState(1);

  const [enemies, setEnemies] = useState([
    { id: 1, lane: 0, top: 40 },
    { id: 2, lane: 1, top: 40 },
    { id: 3, lane: 2, top: 40 },
  ]);

  const [laserVisible, setLaserVisible] = useState(false);
  const [laserY, setLaserY] = useState(100);
  const [isGameOver, setIsGameOver] = useState(false);

  const restartGame = () => {
    setScore(0);
    setTime(60);
    setShipPosition(1);
    setLaserVisible(false);
    setLaserY(100);
    setIsGameOver(false);

    setEnemies([
      { id: 1, lane: 0, top: 40 },
      { id: 2, lane: 1, top: 40 },
      { id: 3, lane: 2, top: 40 },
    ]);
  };

  const moveLeft = () => {
    if (shipPosition > 0) {
      setShipPosition(shipPosition - 1);
    }
  };

  const moveRight = () => {
    if (shipPosition < 2) {
      setShipPosition(shipPosition + 1);
    }
  };

  const shoot = () => {
    if (laserVisible) return;

    setLaserVisible(true);
    setLaserY(100);
  };

  const gameOver = time === 0;

  // Laser movement
  useEffect(() => {
    if (!laserVisible) return;

    const interval = setInterval(() => {
      setLaserY((prev) => prev - 5);
    }, 40);

    return () => clearInterval(interval);
  }, [laserVisible]);

  // Hide laser after reaching top
  useEffect(() => {
    if (laserY <= 0) {
      setLaserVisible(false);
      setLaserY(100);
    }
  }, [laserY]);

  // Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Collision detection
  useEffect(() => {
    if (!laserVisible) return;

    enemies.forEach((enemy) => {
      const enemyBottom = enemy.top + 10;

      if (
        enemy.lane === shipPosition &&
        laserY >= enemy.top &&
        laserY <= enemyBottom
      ) {
        setScore((prev) => prev + 1);
        setLaserVisible(false);
        setLaserY(100);

        setEnemies((prev) =>
          prev.map((e) =>
            e.id === enemy.id
              ? {
                  ...e,
                  lane: Math.floor(Math.random() * 3),
                  top: 40,
                }
              : e
          )
        );
      }
    });
  }, [laserY, laserVisible, enemies, shipPosition]);

  // Enemy movement
  useEffect(() => {
    const interval = setInterval(() => {
      setEnemies((prev) =>
        prev.map((enemy) => ({
          ...enemy,
          top: enemy.top - 2 <= 0 ? 40 : enemy.top - 2,
        }))
      );
    }, 200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app">
      <Header />

      <ScoreBoard score={score} time={time} />

      <GameBoard
        shipPosition={shipPosition}
        enemies={enemies}
        laserVisible={laserVisible}
        laserY={laserY}
      />

      <Controls
        moveLeft={moveLeft}
        moveRight={moveRight}
        shoot={shoot}
      />

      <button
        className="end-game"
        onClick={() => setIsGameOver(true)}
      >
        End Game
      </button>

      {(gameOver || isGameOver) && (
        <GameOver restartGame={restartGame} />
      )}
    </div>
  );
}

export default App;