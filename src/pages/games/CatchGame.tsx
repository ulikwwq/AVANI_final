import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store';

interface FallingItem {
  id: string;
  emoji: string;
  x: number;
  y: number;
  speed: number;
  value: number;
}

const items = [
  { emoji: '🪙', value: 1, weight: 5 },
  { emoji: '💎', value: 3, weight: 2 },
  { emoji: '⭐', value: 2, weight: 3 },
  { emoji: '🎁', value: 5, weight: 1 },
  { emoji: '💣', value: -3, weight: 2 },
];

export default function CatchGame() {
  const navigate = useNavigate();
  const { addGameResult } = useAppStore();
  const [gameState, setGameState] = useState<'ready' | 'playing' | 'ended'>('ready');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [fallingItems, setFallingItems] = useState<FallingItem[]>([]);
  const [catcherX, setCatcherX] = useState(50);
  const [caught, setCaught] = useState<string[]>([]);

  const spawnItem = useCallback(() => {
    const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
    let random = Math.random() * totalWeight;
    let selected = items[0];
    for (const item of items) {
      random -= item.weight;
      if (random <= 0) {
        selected = item;
        break;
      }
    }

    const newItem: FallingItem = {
      id: Math.random().toString(36),
      emoji: selected.emoji,
      x: Math.random() * 80 + 10,
      y: -10,
      speed: 2 + Math.random() * 2,
      value: selected.value,
    };
    setFallingItems(prev => [...prev, newItem]);
  }, []);

  useEffect(() => {
    if (gameState !== 'playing') return;

    const spawnInterval = setInterval(spawnItem, 800);
    return () => clearInterval(spawnInterval);
  }, [gameState, spawnItem]);

  useEffect(() => {
    if (gameState !== 'playing') return;

    const gameLoop = setInterval(() => {
      setFallingItems(prev => {
        const updated = prev.map(item => ({
          ...item,
          y: item.y + item.speed,
        })).filter(item => item.y < 110);

        // Check catches
        updated.forEach(item => {
          if (item.y > 75 && item.y < 90 && Math.abs(item.x - catcherX) < 15) {
            setScore(s => Math.max(0, s + item.value));
            setCaught(c => [...c, item.id]);
          }
        });

        return updated.filter(item => !caught.includes(item.id));
      });
    }, 50);

    return () => clearInterval(gameLoop);
  }, [gameState, catcherX, caught]);

  useEffect(() => {
    if (gameState !== 'playing') return;

    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          setGameState('ended');
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (gameState !== 'playing') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    setCatcherX(Math.max(10, Math.min(90, x)));
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (gameState !== 'playing') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.touches[0].clientX - rect.left) / rect.width) * 100;
    setCatcherX(Math.max(10, Math.min(90, x)));
  };

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setFallingItems([]);
    setCaught([]);
    setGameState('playing');
  };

  const endGame = () => {
    const coins = Math.floor(score * 0.5);
    const xp = score;
    addGameResult({
      childId: 'child1',
      gameType: 'catch',
      score,
      coinsEarned: Math.max(0, coins),
      xpEarned: Math.max(0, xp),
    });
    navigate('/games');
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-lg mx-auto">
        <div className="flex items-center justify-between mb-4">
          <Button variant="ghost" onClick={() => navigate('/games')}>← Назад</Button>
          <h1 className="font-fredoka text-xl text-foreground">🎯 Поймай!</h1>
          <div className="text-right">
            <div className="coin-badge">🪙 {score}</div>
            {gameState === 'playing' && (
              <div className="text-sm text-muted-foreground mt-1">⏱️ {timeLeft}с</div>
            )}
          </div>
        </div>

        {gameState === 'ready' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card-avani text-center py-12"
          >
            <div className="text-6xl mb-4">🎯</div>
            <h2 className="font-fredoka text-2xl text-foreground mb-2">Поймай!</h2>
            <p className="text-muted-foreground mb-6">
              Лови падающие предметы корзинкой. 💎 и ⭐ дают больше очков, а 💣 отнимает!
            </p>
            <Button variant="gold" size="lg" onClick={startGame}>
              🚀 Начать игру
            </Button>
          </motion.div>
        )}

        {gameState === 'playing' && (
          <div
            className="relative bg-gradient-to-b from-blue-900/30 to-purple-900/30 rounded-3xl overflow-hidden"
            style={{ height: '60vh', touchAction: 'none' }}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
          >
            {/* Falling items */}
            <AnimatePresence>
              {fallingItems.map(item => (
                <motion.div
                  key={item.id}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute text-4xl"
                  style={{
                    left: `${item.x}%`,
                    top: `${item.y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  {item.emoji}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Catcher */}
            <div
              className="absolute bottom-4 text-5xl transition-all duration-75"
              style={{ left: `${catcherX}%`, transform: 'translateX(-50%)' }}
            >
              🧺
            </div>

            {/* Instructions */}
            <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-center">
              <p className="text-sm text-muted-foreground bg-background/50 px-3 py-1 rounded-full">
                Двигай мышкой или пальцем
              </p>
            </div>
          </div>
        )}

        {gameState === 'ended' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card-avani text-center py-12"
          >
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="font-fredoka text-2xl text-foreground mb-2">Отлично!</h2>
            <div className="text-4xl font-fredoka text-primary mb-4">{score} очков</div>
            <div className="flex justify-center gap-4 mb-6">
              <div className="text-center">
                <div className="coin-badge">+{Math.max(0, Math.floor(score * 0.5))} 🪙</div>
                <p className="text-xs text-muted-foreground mt-1">Монеты</p>
              </div>
              <div className="text-center">
                <div className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full">+{Math.max(0, score)} XP</div>
                <p className="text-xs text-muted-foreground mt-1">Опыт</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={startGame} className="flex-1">
                🔄 Ещё раз
              </Button>
              <Button variant="gold" onClick={endGame} className="flex-1">
                Забрать награду
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
