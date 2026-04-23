import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

interface Game {
  id: string;
  title: string;
  description: string;
  icon: string;
  path: string;
  color: string;
  coinsReward: string;
  xpReward: string;
}

const games: Game[] = [
  {
    id: 'catch',
    title: 'Поймай!',
    description: 'Лови падающие предметы и зарабатывай монеты',
    icon: '🎯',
    path: '/games/catch',
    color: 'from-red-500 to-orange-400',
    coinsReward: '5-20',
    xpReward: '10-30',
  },
  {
    id: 'draw',
    title: 'Рисуй и раскрашивай',
    description: 'Создавай рисунки и продавай их в галерее',
    icon: '🎨',
    path: '/games/draw',
    color: 'from-pink-500 to-purple-400',
    coinsReward: '5-15',
    xpReward: '10-20',
  },
  {
    id: 'puzzle',
    title: 'Копить или тратить?',
    description: 'Учись принимать финансовые решения',
    icon: '🧩',
    path: '/games/puzzle',
    color: 'from-green-500 to-teal-400',
    coinsReward: '10-25',
    xpReward: '15-35',
  },
  {
    id: 'budget',
    title: 'Строитель бюджета',
    description: 'Распредели бюджет по категориям',
    icon: '💰',
    path: '/games/budget',
    color: 'from-blue-500 to-cyan-400',
    coinsReward: '15-30',
    xpReward: '20-40',
  },
];

export function GameCard({ game }: { game: Game }) {
  const navigate = useNavigate();

  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -5 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => navigate(game.path)}
      className="game-card cursor-pointer"
    >
      <div className={cn('absolute inset-0 opacity-20 bg-gradient-to-br', game.color)} />
      <div className="relative z-10">
        <div className="text-5xl mb-3">{game.icon}</div>
        <h3 className="font-fredoka text-xl text-foreground mb-1">{game.title}</h3>
        <p className="text-sm text-muted-foreground mb-3">{game.description}</p>
        <div className="flex gap-2">
          <span className="coin-badge text-xs">🪙 {game.coinsReward}</span>
          <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded-full">
            +{game.xpReward} XP
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export function GamesList() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {games.map((game, index) => (
        <motion.div
          key={game.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <GameCard game={game} />
        </motion.div>
      ))}
    </div>
  );
}
