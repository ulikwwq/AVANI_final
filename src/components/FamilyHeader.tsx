import { useNavigate, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { useAppStore } from '@/store';
import { AvatarDisplay } from './AvatarPicker';
import { CoinsDisplay } from './CoinsDisplay';

export function FamilyHeader() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, children, logout } = useAppStore();

  if (!user) return null;

  const isParent = user.role === 'parent';
  const currentChild = children.find((c) => c.id === 'child1'); // For demo

  const navItems = isParent
    ? [
        { label: 'Дашборд', path: '/parent/dashboard', icon: '🏠' },
        { label: 'Задачи', path: '/tasks', icon: '📋' },
        { label: 'Чат', path: '/chat', icon: '💬' },
        { label: 'AI Помощник', path: '/ai-chat', icon: '🤖' },
        { label: 'Профиль', path: '/profile', icon: '⚙️' },
      ]
    : [
        { label: 'Дашборд', path: '/child/dashboard', icon: '🏠' },
        { label: 'Задачи', path: '/tasks', icon: '📋' },
        { label: 'Игры', path: '/games', icon: '🎮' },
        { label: 'Магазин', path: '/shop', icon: '🛒' },
        { label: 'Кошелёк', path: '/wallet', icon: '💰' },
        { label: 'Чат', path: '/chat', icon: '💬' },
        { label: 'AI Авани', path: '/ai-chat', icon: '🤖' },
      ];

  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ rotate: [0, -10, 10, 0] }}
              className="cursor-pointer"
              onClick={() => navigate(isParent ? '/parent/dashboard' : '/child/dashboard')}
            >
              <span className="text-2xl font-fredoka text-primary">AVANI</span>
            </motion.div>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={cn(
                  'px-4 py-2 rounded-xl text-sm font-medium transition-all',
                  location.pathname === item.path
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                )}
              >
                <span className="mr-1">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {!isParent && currentChild && (
              <CoinsDisplay amount={currentChild.balance} />
            )}
            <div className="flex items-center gap-2">
              {user.avatarId ? (
                <AvatarDisplay avatarId={user.avatarId} size="sm" />
              ) : (
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                  {user.name[0]}
                </div>
              )}
              <span className="hidden sm:block text-sm font-medium text-foreground">{user.name}</span>
            </div>
            <button
              onClick={logout}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              🚪
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        <nav className="md:hidden flex items-center gap-1 mt-2 overflow-x-auto pb-1 scrollbar-none -mx-1 px-1">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={cn(
                'flex flex-col items-center px-2.5 py-1.5 rounded-xl text-[10px] font-medium whitespace-nowrap transition-all shrink-0',
                location.pathname === item.path
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              )}
            >
              <span className="text-base leading-none mb-0.5">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
