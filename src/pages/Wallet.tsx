import { useState } from 'react';
import { motion } from 'framer-motion';
import { FamilyHeader } from '@/components/FamilyHeader';
import { Button } from '@/components/ui/button';
import { CoinsDisplay, XPBar, PiggyBankCard, GoalCard } from '@/components/CoinsDisplay';
import { useAppStore } from '@/store';

export default function Wallet() {
  const { children, goals, transferToPiggy, createGoal, contributeToGoal } = useAppStore();
  const [showTransfer, setShowTransfer] = useState(false);
  const [showNewGoal, setShowNewGoal] = useState(false);
  const [transferAmount, setTransferAmount] = useState(10);
  const [goalTitle, setGoalTitle] = useState('');
  const [goalAmount, setGoalAmount] = useState(100);

  const child = children.find(c => c.id === 'child1') || children[0];
  const childGoals = goals.filter(g => g.childId === child?.id);

  if (!child) return null;

  const handleTransfer = () => {
    if (transferAmount > 0 && transferAmount <= child.balance) {
      transferToPiggy(child.id, transferAmount);
      setShowTransfer(false);
      setTransferAmount(10);
    }
  };

  const handleCreateGoal = () => {
    if (!goalTitle.trim() || goalAmount <= 0) return;
    createGoal({
      childId: child.id,
      title: goalTitle,
      targetAmount: goalAmount,
    });
    setShowNewGoal(false);
    setGoalTitle('');
    setGoalAmount(100);
  };

  return (
    <div className="min-h-screen bg-background">
      <FamilyHeader />
      
      <main className="container py-6 max-w-2xl">
        <h1 className="font-fredoka text-2xl text-foreground mb-6">💰 Мой кошелёк</h1>

        {/* Balance overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-avani mb-6"
        >
          <div className="text-center py-4">
            <p className="text-muted-foreground mb-2">Твой баланс</p>
            <div className="flex justify-center">
              <CoinsDisplay amount={child.balance} size="lg" animated />
            </div>
            <div className="mt-4">
              <XPBar current={child.xp} level={child.level} />
            </div>
          </div>
        </motion.div>

        {/* Piggy Bank */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <div className="card-avani">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-4xl">🐷</span>
                <div>
                  <h3 className="font-fredoka text-xl text-foreground">Копилка</h3>
                  <p className="text-sm text-muted-foreground">
                    💡 Сбережения для больших целей
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-fredoka text-pink-400">{child.piggyBank} 🪙</div>
              </div>
            </div>

            <Button variant="outline" className="w-full" onClick={() => setShowTransfer(!showTransfer)}>
              {showTransfer ? 'Отмена' : 'Пополнить копилку'}
            </Button>

            {showTransfer && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-4 p-4 bg-muted rounded-xl"
              >
                <label className="text-sm text-muted-foreground mb-2 block">
                  Сколько монет перевести?
                </label>
                <div className="flex gap-3">
                  <input
                    type="number"
                    value={transferAmount}
                    onChange={(e) => setTransferAmount(Math.min(Number(e.target.value), child.balance))}
                    min={1}
                    max={child.balance}
                    className="flex-1 bg-background text-foreground px-4 py-2 rounded-xl border border-border"
                  />
                  <Button variant="gold" onClick={handleTransfer} disabled={transferAmount <= 0}>
                    Перевести
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Максимум: {child.balance} 🪙
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Goals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-fredoka text-xl text-foreground">🎯 Мои цели</h2>
            <Button variant="outline" size="sm" onClick={() => setShowNewGoal(!showNewGoal)}>
              {showNewGoal ? 'Отмена' : '+ Новая цель'}
            </Button>
          </div>

          {showNewGoal && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="card-avani mb-4"
            >
              <h3 className="font-fredoka text-lg text-foreground mb-4">Новая цель</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">На что копишь?</label>
                  <input
                    type="text"
                    value={goalTitle}
                    onChange={(e) => setGoalTitle(e.target.value)}
                    placeholder="Например: Новая игрушка"
                    className="w-full bg-muted text-foreground px-4 py-3 rounded-xl border border-border focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Сколько нужно монет?</label>
                  <input
                    type="number"
                    value={goalAmount}
                    onChange={(e) => setGoalAmount(Number(e.target.value))}
                    min={10}
                    className="w-full bg-muted text-foreground px-4 py-3 rounded-xl border border-border focus:outline-none focus:border-primary"
                  />
                </div>
                <Button variant="gold" className="w-full" onClick={handleCreateGoal}>
                  Создать цель
                </Button>
              </div>
            </motion.div>
          )}

          <div className="space-y-4">
            {childGoals.length === 0 ? (
              <div className="card-avani text-center py-8">
                <p className="text-4xl mb-2">🎯</p>
                <p className="text-muted-foreground">У тебя пока нет целей</p>
                <p className="text-sm text-muted-foreground">Создай цель и копи на неё монеты!</p>
              </div>
            ) : (
              childGoals.map((goal) => (
                <GoalCard
                  key={goal.id}
                  {...goal}
                  onContribute={() => {
                    const amount = Math.min(10, child.balance, goal.targetAmount - goal.currentAmount);
                    if (amount > 0) contributeToGoal(goal.id, amount);
                  }}
                />
              ))
            )}
          </div>
        </motion.div>

        {/* Financial tip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 p-4 bg-primary/10 border border-primary/30 rounded-xl"
        >
          <p className="text-sm text-foreground">
            💡 <strong>Совет:</strong> Старайся откладывать 20-30% от заработка в копилку. 
            Это поможет быстрее накопить на большие цели!
          </p>
        </motion.div>
      </main>
    </div>
  );
}
