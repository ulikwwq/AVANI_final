import { motion } from 'framer-motion';
import { FamilyHeader } from '@/components/FamilyHeader';
import { GamesList } from '@/components/GameCard';
import { useAppStore } from '@/store';

export default function Games() {
  const { gameResults } = useAppStore();

  // Stats
  const totalGames = gameResults.length;
  const totalCoins = gameResults.reduce((sum, r) => sum + r.coinsEarned, 0);
  const totalXP = gameResults.reduce((sum, r) => sum + r.xpEarned, 0);

  return (
    <div className="min-h-screen bg-background">
      <FamilyHeader />
      
      <main className="container py-6">
        <h1 className="font-fredoka text-2xl text-foreground mb-6">🎮 Игры</h1>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card-avani text-center"
          >
            <div className="text-2xl font-fredoka text-foreground">{totalGames}</div>
            <p className="text-xs text-muted-foreground">Игр сыграно</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card-avani text-center"
          >
            <div className="text-2xl font-fredoka text-primary">{totalCoins} 🪙</div>
            <p className="text-xs text-muted-foreground">Заработано</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card-avani text-center"
          >
            <div className="text-2xl font-fredoka text-purple-400">{totalXP} XP</div>
            <p className="text-xs text-muted-foreground">Получено</p>
          </motion.div>
        </div>

        {/* Games list */}
        <GamesList />

        {/* Tip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 p-4 bg-muted rounded-xl"
        >
          <p className="text-sm text-muted-foreground">
            💡 <strong className="text-foreground">Совет:</strong> Финансовые игры учат важным навыкам! 
            Попробуй «Строитель бюджета» чтобы научиться распределять деньги.
          </p>
        </motion.div>
      </main>
    </div>
  );
}
