import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Task } from '@/store';

interface TaskCardProps {
  task: Task;
  isParent?: boolean;
  onComplete?: () => void;
  onApprove?: () => void;
  onReject?: () => void;
}

export function TaskCard({ task, isParent, onComplete, onApprove, onReject }: TaskCardProps) {
  const statusConfig = {
    pending: { label: 'Ждёт выполнения', color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
    awaiting_approval: { label: 'На проверке', color: 'text-blue-400', bg: 'bg-blue-400/10' },
    approved: { label: 'Выполнено!', color: 'text-green-400', bg: 'bg-green-400/10' },
    completed: { label: 'Завершено', color: 'text-gray-400', bg: 'bg-gray-400/10' },
  };

  const status = statusConfig[task.status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card-avani hover:border-primary/50 transition-colors"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className={cn('text-xs px-2 py-0.5 rounded-full', status.bg, status.color)}>
              {status.label}
            </span>
          </div>
          <h3 className="font-fredoka text-lg text-foreground">{task.title}</h3>
          <p className="text-sm text-muted-foreground mt-1">{task.description}</p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <div className="coin-badge">
            🪙 {task.coins}
          </div>
          <div className="text-xs text-purple-400 bg-purple-400/10 px-2 py-0.5 rounded-full">
            +{task.xp} XP
          </div>
        </div>
      </div>

      {task.status === 'pending' && !isParent && onComplete && (
        <Button
          onClick={onComplete}
          variant="gold"
          className="w-full mt-4"
        >
          ✓ Выполнено!
        </Button>
      )}

      {task.status === 'awaiting_approval' && isParent && (
        <div className="flex gap-2 mt-4">
          <Button
            onClick={onApprove}
            variant="success"
            className="flex-1"
          >
            ✓ Подтвердить
          </Button>
          <Button
            onClick={onReject}
            variant="outline"
            className="flex-1"
          >
            ✗ Вернуть
          </Button>
        </div>
      )}

      {task.status === 'approved' && (
        <div className="mt-4 text-center text-success font-medium">
          ✨ Отличная работа!
        </div>
      )}
    </motion.div>
  );
}
