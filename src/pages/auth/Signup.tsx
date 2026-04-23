import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useAppStore, UserRole } from '@/store';

export default function Signup() {
  const navigate = useNavigate();
  const signup = useAppStore((s) => s.signup);
  const [step, setStep] = useState<'role' | 'form'>('role');
  const [role, setRole] = useState<UserRole | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRoleSelect = (selectedRole: UserRole) => {
    setRole(selectedRole);
    setStep('form');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!role) return;

    setLoading(true);
    const success = await signup(email, password, name, role);
    setLoading(false);

    if (success) {
      navigate(role === 'parent' ? '/onboarding/parent' : '/onboarding/child');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-avani w-full max-w-md"
      >
        <div className="text-center mb-8">
          <span className="text-4xl font-fredoka text-primary">AVANI</span>
          <h1 className="text-2xl font-fredoka text-foreground mt-2">Регистрация</h1>
        </div>

        {step === 'role' && (
          <div className="space-y-4">
            <p className="text-center text-muted-foreground mb-6">Выберите вашу роль:</p>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleRoleSelect('parent')}
              className="w-full p-6 card-avani hover:border-primary/50 transition-colors text-left"
            >
              <div className="flex items-center gap-4">
                <div className="text-5xl">👨‍👩‍👧</div>
                <div>
                  <h3 className="font-fredoka text-xl text-foreground">Родитель</h3>
                  <p className="text-sm text-muted-foreground">
                    Создавайте задачи, управляйте бюджетом и контролируйте прогресс
                  </p>
                </div>
              </div>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleRoleSelect('child')}
              className="w-full p-6 card-avani hover:border-primary/50 transition-colors text-left"
            >
              <div className="flex items-center gap-4">
                <div className="text-5xl">🧒</div>
                <div>
                  <h3 className="font-fredoka text-xl text-foreground">Ребёнок</h3>
                  <p className="text-sm text-muted-foreground">
                    Выполняйте задачи, зарабатывайте монеты и играйте в игры
                  </p>
                </div>
              </div>
            </motion.button>
          </div>
        )}

        {step === 'form' && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <button
              type="button"
              onClick={() => setStep('role')}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              ← Назад к выбору роли
            </button>

            <div className="bg-muted px-4 py-2 rounded-xl text-center">
              <span className="text-lg mr-2">{role === 'parent' ? '👨‍👩‍👧' : '🧒'}</span>
              <span className="text-foreground">{role === 'parent' ? 'Родитель' : 'Ребёнок'}</span>
            </div>

            <div>
              <label className="text-sm text-muted-foreground mb-1 block">Имя</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ваше имя"
                className="w-full bg-muted text-foreground px-4 py-3 rounded-xl border border-border focus:outline-none focus:border-primary transition-colors"
                required
              />
            </div>

            <div>
              <label className="text-sm text-muted-foreground mb-1 block">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full bg-muted text-foreground px-4 py-3 rounded-xl border border-border focus:outline-none focus:border-primary transition-colors"
                required
              />
            </div>

            <div>
              <label className="text-sm text-muted-foreground mb-1 block">Пароль</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-muted text-foreground px-4 py-3 rounded-xl border border-border focus:outline-none focus:border-primary transition-colors"
                required
                minLength={6}
              />
            </div>

            <Button type="submit" variant="gold" className="w-full" disabled={loading}>
              {loading ? '⏳ Создание...' : 'Создать аккаунт'}
            </Button>
          </form>
        )}

        <p className="text-center mt-6 text-sm text-muted-foreground">
          Уже есть аккаунт?{' '}
          <Link to="/auth/login" className="text-primary hover:underline">
            Войти
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
