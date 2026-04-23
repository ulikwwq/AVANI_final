import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { AvatarPicker } from '@/components/AvatarPicker';
import { useAppStore } from '@/store';

export default function ChildOnboarding() {
  const navigate = useNavigate();
  const { user, setUser } = useAppStore();
  const [step, setStep] = useState(1);
  const [avatarId, setAvatarId] = useState<number | null>(null);

  const handleSelectAvatar = () => {
    if (!avatarId || !user) return;
    setUser({ ...user, avatarId });
    setStep(2);
  };

  const tutorials = [
    { icon: '📋', title: 'Задачи', desc: 'Выполняй задания от родителей и зарабатывай монеты!' },
    { icon: '🪙', title: 'Монеты', desc: 'Копи монеты и трать их в магазине на крутые награды' },
    { icon: '🐷', title: 'Копилка', desc: 'Откладывай часть монет в копилку для больших целей' },
    { icon: '🎮', title: 'Игры', desc: 'Играй в мини-игры и получай дополнительные монеты и XP' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        key={step}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="card-avani w-full max-w-lg"
      >
        {step === 1 && (
          <div>
            <div className="text-center mb-6">
              <div className="text-5xl mb-3">🎨</div>
              <h1 className="text-2xl font-fredoka text-foreground">Выбери свой аватар!</h1>
              <p className="text-muted-foreground">Кем ты хочешь быть в AVANI?</p>
            </div>

            <AvatarPicker selectedId={avatarId} onSelect={setAvatarId} />

            <Button
              onClick={handleSelectAvatar}
              variant="gold"
              className="w-full mt-6"
              disabled={!avatarId}
            >
              Выбрать! →
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="text-center">
            <div className="text-5xl mb-4">🌟</div>
            <h2 className="text-2xl font-fredoka text-foreground mb-2">Добро пожаловать в AVANI!</h2>
            <p className="text-muted-foreground mb-6">Вот как всё работает:</p>

            <div className="space-y-3 text-left">
              {tutorials.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.15 }}
                  className="flex items-start gap-3 bg-muted p-3 rounded-xl"
                >
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <h4 className="font-fredoka text-foreground">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <Button onClick={() => setStep(3)} variant="gold" className="w-full mt-6">
              Понятно! →
            </Button>
          </div>
        )}

        {step === 3 && (
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1, rotate: [0, -10, 10, 0] }}
              transition={{ type: 'spring', bounce: 0.5 }}
              className="text-7xl mb-4"
            >
              🎉
            </motion.div>
            <h2 className="text-2xl font-fredoka text-foreground mb-2">
              Первое задание: Первый заработок!
            </h2>
            <p className="text-muted-foreground mb-6">
              Выполни 3 простые задачи и получи свой первый подарок — 50 монет!
            </p>
            
            <div className="bg-muted p-4 rounded-xl mb-6">
              <div className="flex items-center justify-center gap-2">
                <span className="text-3xl">🪙</span>
                <span className="text-3xl font-fredoka text-primary">+50</span>
              </div>
              <p className="text-sm text-muted-foreground mt-2">Бонус за начало!</p>
            </div>

            <Button onClick={() => navigate('/child/dashboard')} variant="gold" size="lg" className="w-full">
              🚀 Начать приключение!
            </Button>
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
