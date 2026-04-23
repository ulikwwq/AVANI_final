import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FamilyHeader } from '@/components/FamilyHeader';
import { Button } from '@/components/ui/button';
import { TaskCard } from '@/components/TaskCard';
import { AvatarDisplay } from '@/components/AvatarPicker';
import { CoinsDisplay, XPBar, PiggyBankCard, GoalCard } from '@/components/CoinsDisplay';
import { useAppStore } from '@/store';

export default function ChildDashboard() {
  const navigate = useNavigate();
  const { user, children, tasks, goals, completeTask, gameResults } = useAppStore();
  
  // For demo, use first child or find by user
  const child = children.find(c => c.id === 'child1') || children[0];
  const childTasks = tasks.filter(t => t.childId === child?.id && t.status !== 'approved');
  const childGoals = goals.filter(g => g.childId === child?.id);
  
  // Stats
  const completedThisWeek = tasks.filter(t => t.childId === child?.id && t.status === 'approved').length;
  const coinsEarnedThisWeek = tasks
    .filter(t => t.childId === child?.id && t.status === 'approved')
    .reduce((sum, t) => sum + t.coins, 0);

  if (!child) return null;

  return (
    <div className="min-h-screen bg-background">
      <FamilyHeader />
      
      <main className="container py-6">
        {/* Hero section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-avani mb-6"
        >
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex items-center gap-4">
              <AvatarDisplay avatarId={child.avatarId} size="lg" />
              <div>
                <h1 className="font-fredoka text-2xl text-foreground">
                  Привет, {child.name}! 👋
                </h1>
                <XPBar current={child.xp} level={child.level} />
              </div>
            </div>
            
            <div className="flex-1 flex flex-wrap justify-center md:justify-end gap-4">
              <div className="text-center">
                <CoinsDisplay amount={child.balance} size="lg" animated />
                <p className="text-xs text-muted-foreground mt-1">Баланс</p>
              </div>
              <div className="text-center">
                <div className="bg-pink-500/20 text-pink-400 px-4 py-2 rounded-full font-bold">
                  🐷 {child.piggyBank}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Копилка</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="card-avani text-center"
          >
            <div className="text-3xl mb-1">✅</div>
            <div className="text-2xl font-fredoka text-foreground">{completedThisWeek}</div>
            <p className="text-xs text-muted-foreground">Задач выполнено</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="card-avani text-center"
          >
            <div className="text-3xl mb-1">🪙</div>
            <div className="text-2xl font-fredoka text-foreground">{coinsEarnedThisWeek}</div>
            <p className="text-xs text-muted-foreground">Заработано</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="card-avani text-center"
          >
            <div className="text-3xl mb-1">🎮</div>
            <div className="text-2xl font-fredoka text-foreground">{gameResults.length}</div>
            <p className="text-xs text-muted-foreground">Игр сыграно</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="card-avani text-center"
          >
            <div className="text-3xl mb-1">⭐</div>
            <div className="text-2xl font-fredoka text-foreground">{child.xp}</div>
            <p className="text-xs text-muted-foreground">Всего XP</p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Tasks */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-fredoka text-xl text-foreground">📋 Мои задачи</h2>
              <Button variant="outline" size="sm" onClick={() => navigate('/tasks')}>
                Все →
              </Button>
            </div>

            <div className="space-y-3">
              {childTasks.length === 0 ? (
                <div className="card-avani text-center py-8">
                  <p className="text-4xl mb-2">🎉</p>
                  <p className="text-muted-foreground">Все задачи выполнены!</p>
                </div>
              ) : (
                childTasks.slice(0, 3).map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onComplete={() => completeTask(task.id)}
                  />
                ))
              )}
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            {/* Games quick access */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-fredoka text-xl text-foreground">🎮 Игры</h2>
                <Button variant="outline" size="sm" onClick={() => navigate('/games')}>
                  Все →
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: '🎯', name: 'Поймай!', path: '/games/catch' },
                  { icon: '🎨', name: 'Рисование', path: '/games/draw' },
                  { icon: '🧩', name: 'Финансы', path: '/games/puzzle' },
                  { icon: '💰', name: 'Бюджет', path: '/games/budget' },
                ].map((game) => (
                  <motion.button
                    key={game.path}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate(game.path)}
                    className="card-avani text-center py-4 hover:border-primary/50 transition-colors"
                  >
                    <div className="text-3xl mb-1">{game.icon}</div>
                    <p className="text-sm font-medium text-foreground">{game.name}</p>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Piggy & Goals */}
            <PiggyBankCard amount={child.piggyBank} onTransfer={() => navigate('/wallet')} />

            {childGoals.length > 0 && (
              <div>
                <h3 className="font-fredoka text-lg text-foreground mb-3">🎯 Мои цели</h3>
                <GoalCard {...childGoals[0]} onContribute={() => navigate('/wallet')} />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
