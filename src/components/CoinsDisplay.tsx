import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface CoinsDisplayProps {
  amount: number;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}

export function CoinsDisplay({ amount, size = 'md', animated = false }: CoinsDisplayProps) {
  const sizeClasses = {
    sm: 'text-sm px-2 py-0.5',
    md: 'text-base px-3 py-1',
    lg: 'text-xl px-4 py-2',
  };

  const Wrapper = animated ? motion.div : 'div';
  const animationProps = animated ? {
    initial: { scale: 1 },
    animate: { scale: [1, 1.1, 1] },
    transition: { duration: 0.3 },
  } : {};

  return (
    <Wrapper
      {...animationProps}
      className={cn(
        'coin-badge',
        sizeClasses[size]
      )}
    >
      <span className="animate-float inline-block">🪙</span>
      <span>{amount.toLocaleString()}</span>
    </Wrapper>
  );
}

interface XPBarProps {
  current: number;
  level: number;
}

export function XPBar({ current, level }: XPBarProps) {
  const xpInCurrentLevel = current % 100;
  const progress = (xpInCurrentLevel / 100) * 100;

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-1 bg-purple-600/30 px-3 py-1 rounded-full">
        <span className="text-purple-400 text-sm font-bold">Ур. {level}</span>
      </div>
      <div className="flex-1">
        <div className="xp-bar">
          <motion.div
            className="xp-bar-fill"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
        <span className="text-xs text-muted-foreground mt-1 block">
          {xpInCurrentLevel}/100 XP
        </span>
      </div>
    </div>
  );
}

interface PiggyBankCardProps {
  amount: number;
  onTransfer?: () => void;
}

export function PiggyBankCard({ amount, onTransfer }: PiggyBankCardProps) {
  return (
    <div className="card-avani relative overflow-hidden">
      <div className="absolute top-2 right-2 text-4xl opacity-30">🐷</div>
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl">🐷</span>
          <h3 className="text-lg font-fredoka text-foreground">Копилка</h3>
          <span className="tooltip-finance ml-auto">
            💡 Тут твои сбережения
          </span>
        </div>
        <div className="flex items-center justify-between">
          <CoinsDisplay amount={amount} size="lg" />
          {onTransfer && (
            <button
              onClick={onTransfer}
              className="text-sm text-primary hover:text-primary/80 transition-colors"
            >
              Пополнить →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

interface GoalCardProps {
  title: string;
  targetAmount: number;
  currentAmount: number;
  imageUrl?: string;
  onContribute?: () => void;
}

export function GoalCard({ title, targetAmount, currentAmount, imageUrl, onContribute }: GoalCardProps) {
  const progress = Math.min((currentAmount / targetAmount) * 100, 100);
  const remaining = targetAmount - currentAmount;

  return (
    <div className="card-avani">
      <div className="flex items-start gap-3">
        <div className="text-3xl">{imageUrl || '🎯'}</div>
        <div className="flex-1">
          <h4 className="font-fredoka text-foreground">{title}</h4>
          <div className="mt-2">
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <div className="flex justify-between mt-1 text-sm">
              <span className="text-muted-foreground">{currentAmount} / {targetAmount}</span>
              <span className="text-success">Осталось: {remaining} 🪙</span>
            </div>
          </div>
        </div>
      </div>
      {onContribute && progress < 100 && (
        <button
          onClick={onContribute}
          className="w-full mt-3 py-2 bg-muted hover:bg-muted/80 rounded-xl text-sm text-foreground transition-colors"
        >
          Добавить монеты
        </button>
      )}
      {progress >= 100 && (
        <div className="mt-3 text-center text-success font-semibold animate-pulse">
          🎉 Цель достигнута!
        </div>
      )}
    </div>
  );
}
