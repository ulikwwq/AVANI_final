import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store';

export default function Login() {
  const navigate = useNavigate();
  const login = useAppStore((s) => s.login);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const success = await login(email, password);
    setLoading(false);

    if (success) {
      const isParent = email.includes('parent');
      navigate(isParent ? '/parent/dashboard' : '/child/dashboard');
    } else {
      setError('Неверный email или пароль. Используйте тестовые аккаунты.');
    }
  };

  const quickLogin = async (type: 'parent' | 'child') => {
    setLoading(true);
    const email = type === 'parent' ? 'parent@avani.test' : 'kid@avani.test';
    const success = await login(email, 'password');
    setLoading(false);
    if (success) {
      navigate(type === 'parent' ? '/parent/dashboard' : '/child/dashboard');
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
          <h1 className="text-2xl font-fredoka text-foreground mt-2">Вход</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-muted-foreground mb-1 block">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@example.com"
              className="w-full bg-muted text-foreground px-4 py-3 rounded-xl border border-border focus:outline-none focus:border-primary transition-colors"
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
            />
          </div>

          {error && (
            <p className="text-destructive text-sm bg-destructive/10 px-3 py-2 rounded-xl">{error}</p>
          )}

          <Button type="submit" variant="gold" className="w-full" disabled={loading}>
            {loading ? '⏳ Загрузка...' : 'Войти'}
          </Button>
        </form>

        <div className="mt-6">
          <p className="text-sm text-muted-foreground text-center mb-3">Быстрый вход (демо):</p>
          <div className="flex gap-3">
            <Button onClick={() => quickLogin('parent')} variant="outline" className="flex-1" size="sm">
              👨‍👩‍👧 Родитель
            </Button>
            <Button onClick={() => quickLogin('child')} variant="outline" className="flex-1" size="sm">
              🧒 Ребёнок
            </Button>
          </div>
        </div>

        <p className="text-center mt-6 text-sm text-muted-foreground">
          Нет аккаунта?{' '}
          <Link to="/auth/signup" className="text-primary hover:underline">
            Зарегистрироваться
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
