import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FamilyHeader } from '@/components/FamilyHeader';
import { Button } from '@/components/ui/button';
import { AvatarDisplay } from '@/components/AvatarPicker';
import { useAppStore } from '@/store';

export default function Profile() {
  const navigate = useNavigate();
  const { user, children, allowances, setAllowance, logout } = useAppStore();
  const [allowanceAmount, setAllowanceAmount] = useState(50);
  
  if (!user) return null;

  const isParent = user.role === 'parent';
  const child = children.find(c => c.id === 'child1');
  const currentAllowance = allowances.find(a => a.childId === 'child1');

  const handleSetAllowance = () => {
    if (!child) return;
    setAllowance({
      childId: child.id,
      amount: allowanceAmount,
      frequency: 'weekly',
      isActive: true,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <FamilyHeader />
      
      <main className="container py-6 max-w-2xl">
        <h1 className="font-fredoka text-2xl text-foreground mb-6">⚙️ Настройки</h1>

        {/* Profile info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-avani mb-6"
        >
          <div className="flex items-center gap-4">
            {user.avatarId ? (
              <AvatarDisplay avatarId={user.avatarId} size="lg" />
            ) : (
              <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center text-3xl text-primary-foreground font-bold">
                {user.name[0]}
              </div>
            )}
            <div>
              <h2 className="font-fredoka text-xl text-foreground">{user.name}</h2>
              <p className="text-muted-foreground">{user.email}</p>
              <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">
                {isParent ? 'Родитель' : 'Ребёнок'}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Parent-specific settings */}
        {isParent && child && (
          <>
            {/* Allowance settings */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="card-avani mb-6"
            >
              <h3 className="font-fredoka text-lg text-foreground mb-4">
                💰 Еженедельное пособие для {child.name}
              </h3>
              
              {currentAllowance?.isActive ? (
                <div className="bg-success/10 text-success p-3 rounded-xl mb-4">
                  ✓ Активно: {currentAllowance.amount} 🪙 в неделю
                </div>
              ) : (
                <p className="text-muted-foreground mb-4">
                  Настройте автоматическое пособие для ребёнка
                </p>
              )}

              <div className="flex gap-3">
                <input
                  type="number"
                  value={allowanceAmount}
                  onChange={(e) => setAllowanceAmount(Number(e.target.value))}
                  min={10}
                  max={200}
                  className="flex-1 bg-muted text-foreground px-4 py-3 rounded-xl border border-border"
                />
                <Button variant="gold" onClick={handleSetAllowance}>
                  {currentAllowance ? 'Обновить' : 'Установить'}
                </Button>
              </div>
              
              <p className="text-xs text-muted-foreground mt-2">
                💡 Пособие начисляется каждую неделю автоматически
              </p>
            </motion.div>

            {/* Child management */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card-avani mb-6"
            >
              <h3 className="font-fredoka text-lg text-foreground mb-4">👨‍👩‍👧 Мои дети</h3>
              
              {children.map((c) => (
                <div key={c.id} className="flex items-center justify-between p-3 bg-muted rounded-xl mb-2">
                  <div className="flex items-center gap-3">
                    <AvatarDisplay avatarId={c.avatarId} size="sm" />
                    <span className="text-foreground">{c.name}</span>
                  </div>
                  <span className="text-muted-foreground">Ур. {c.level}</span>
                </div>
              ))}
              
              <Button variant="outline" className="w-full mt-3" onClick={() => navigate('/onboarding/parent')}>
                + Добавить ребёнка
              </Button>
            </motion.div>
          </>
        )}

        {/* Help link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card-avani mb-6"
        >
          <button
            onClick={() => navigate('/help')}
            className="w-full flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">📚</span>
              <span className="text-foreground">Уроки финансовой грамотности</span>
            </div>
            <span className="text-muted-foreground">→</span>
          </button>
        </motion.div>

        {/* Logout */}
        <Button variant="outline" className="w-full" onClick={logout}>
          🚪 Выйти
        </Button>
      </main>
    </div>
  );
}
