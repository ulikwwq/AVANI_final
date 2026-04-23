import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { AvatarPicker } from '@/components/AvatarPicker';
import { useAppStore } from '@/store';

export default function ParentOnboarding() {
  const navigate = useNavigate();
  const { user, addChild } = useAppStore();
  const [step, setStep] = useState(1);
  const [childName, setChildName] = useState('');
  const [childAvatarId, setChildAvatarId] = useState<number | null>(null);

  const handleAddChild = () => {
    if (!childName.trim() || !childAvatarId) return;
    
    addChild({
      name: childName,
      avatarId: childAvatarId,
      balance: 0,
      piggyBank: 0,
      xp: 0,
      level: 1,
      parentId: user?.id || '',
    });

    setStep(3);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        key={step}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="card-avani w-full max-w-lg"
      >
        {step === 1 && (
          <div className="text-center">
            <div className="text-6xl mb-4">👋</div>
            <h1 className="text-2xl font-fredoka text-foreground mb-2">
              Добро пожаловать, {user?.name}!
            </h1>
            <p className="text-muted-foreground mb-6">
              Давайте настроим AVANI для вашей семьи. Это займёт всего минуту.
            </p>
            <Button onClick={() => setStep(2)} variant="gold" size="lg">
              Начать настройку →
            </Button>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-xl font-fredoka text-foreground mb-2">Добавьте ребёнка</h2>
            <p className="text-sm text-muted-foreground mb-6">
              Создайте профиль для вашего ребёнка
            </p>

            <div className="space-y-6">
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Имя ребёнка</label>
                <input
                  type="text"
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder="Как зовут вашего ребёнка?"
                  className="w-full bg-muted text-foreground px-4 py-3 rounded-xl border border-border focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Выберите аватар</label>
                <AvatarPicker selectedId={childAvatarId} onSelect={setChildAvatarId} />
              </div>

              <Button
                onClick={handleAddChild}
                variant="gold"
                className="w-full"
                disabled={!childName.trim() || !childAvatarId}
              >
                Добавить ребёнка
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', bounce: 0.5 }}
              className="text-6xl mb-4"
            >
              🎉
            </motion.div>
            <h2 className="text-2xl font-fredoka text-foreground mb-2">Готово!</h2>
            <p className="text-muted-foreground mb-6">
              Профиль {childName} создан. Теперь вы можете создавать задачи и управлять наградами.
            </p>
            
            <div className="space-y-3">
              <Button onClick={() => navigate('/parent/dashboard')} variant="gold" size="lg" className="w-full">
                Перейти к дашборду
              </Button>
              <Button onClick={() => { setStep(2); setChildName(''); setChildAvatarId(null); }} variant="outline" className="w-full">
                + Добавить ещё ребёнка
              </Button>
            </div>
          </div>
        )}

        <div className="flex justify-center gap-2 mt-6">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`w-2 h-2 rounded-full transition-colors ${
                s === step ? 'bg-primary' : 'bg-muted'
              }`}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
