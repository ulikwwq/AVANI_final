import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

export default function Landing() {
  const navigate = useNavigate();

  const features = [
    { icon: '📋', title: 'Задачи', desc: 'Дети выполняют задания и зарабатывают монеты' },
    { icon: '💰', title: 'Финансы', desc: 'Учим копить, тратить и планировать бюджет' },
    { icon: '🎮', title: 'Игры', desc: 'Обучающие мини-игры для всей семьи' },
    { icon: '🎯', title: 'Цели', desc: 'Ставим цели и достигаем их вместе' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <main className="flex-1 container py-12">
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <span className="text-6xl md:text-8xl font-fredoka text-primary">AVANI</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-2xl md:text-4xl font-fredoka text-foreground mb-4"
          >
            Семейный трекер финансовой грамотности
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground mb-8"
          >
            Учите детей управлять деньгами через игру. Создавайте задачи, 
            начисляйте монеты, играйте вместе и ставьте цели!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button onClick={() => navigate('/auth/signup')} variant="gold" size="xl">
              🚀 Начать бесплатно
            </Button>
            <Button onClick={() => navigate('/auth/login')} variant="outline" size="xl">
              Войти
            </Button>
          </motion.div>
        </div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16"
        >
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.1 }}
              className="card-avani text-center"
            >
              <div className="text-4xl mb-3">{feature.icon}</div>
              <h3 className="font-fredoka text-lg text-foreground mb-1">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Demo accounts */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-16 text-center"
        >
          <p className="text-sm text-muted-foreground mb-3">Тестовые аккаунты для демо:</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center text-sm">
            <div className="bg-muted px-4 py-2 rounded-xl">
              <strong className="text-foreground">Родитель:</strong>{' '}
              <span className="text-muted-foreground">parent@avani.test</span>
            </div>
            <div className="bg-muted px-4 py-2 rounded-xl">
              <strong className="text-foreground">Ребёнок:</strong>{' '}
              <span className="text-muted-foreground">kid@avani.test</span>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6">
        <div className="container text-center text-sm text-muted-foreground">
          <p>AVANI © 2024 — Учим финансовой грамотности через игру</p>
        </div>
      </footer>
    </div>
  );
}
