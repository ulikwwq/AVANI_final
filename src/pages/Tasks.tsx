import { useState } from 'react';
import { motion } from 'framer-motion';
import { FamilyHeader } from '@/components/FamilyHeader';
import { Button } from '@/components/ui/button';
import { TaskCard } from '@/components/TaskCard';
import { CreateTaskForm } from '@/components/CreateTaskForm';
import { useAppStore } from '@/store';

export default function Tasks() {
  const { user, children, tasks, completeTask, approveTask, rejectTask } = useAppStore();
  const [showCreate, setShowCreate] = useState(false);
  const [filter, setFilter] = useState<'all' | 'pending' | 'awaiting' | 'approved'>('all');
  
  const isParent = user?.role === 'parent';
  const childId = isParent ? children[0]?.id : 'child1';

  const filteredTasks = tasks
    .filter(t => t.childId === childId)
    .filter(t => {
      if (filter === 'all') return true;
      if (filter === 'pending') return t.status === 'pending';
      if (filter === 'awaiting') return t.status === 'awaiting_approval';
      if (filter === 'approved') return t.status === 'approved';
      return true;
    });

  const filters = [
    { key: 'all', label: 'Все', count: tasks.filter(t => t.childId === childId).length },
    { key: 'pending', label: 'Активные', count: tasks.filter(t => t.childId === childId && t.status === 'pending').length },
    { key: 'awaiting', label: 'На проверке', count: tasks.filter(t => t.childId === childId && t.status === 'awaiting_approval').length },
    { key: 'approved', label: 'Выполненные', count: tasks.filter(t => t.childId === childId && t.status === 'approved').length },
  ];

  return (
    <div className="min-h-screen bg-background">
      <FamilyHeader />
      
      <main className="container py-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-fredoka text-2xl text-foreground">📋 Задачи</h1>
          {isParent && (
            <Button variant="gold" onClick={() => setShowCreate(true)}>
              + Новая задача
            </Button>
          )}
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key as typeof filter)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                filter === f.key
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              {f.label} ({f.count})
            </button>
          ))}
        </div>

        {showCreate && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <CreateTaskForm
              childId={childId}
              onSuccess={() => setShowCreate(false)}
              onCancel={() => setShowCreate(false)}
            />
          </motion.div>
        )}

        <div className="space-y-4">
          {filteredTasks.length === 0 ? (
            <div className="card-avani text-center py-12">
              <p className="text-5xl mb-3">📭</p>
              <p className="text-xl font-fredoka text-foreground mb-2">Задач нет</p>
              <p className="text-muted-foreground">
                {isParent ? 'Создайте первую задачу для ребёнка' : 'Ожидайте новые задачи от родителей'}
              </p>
            </div>
          ) : (
            filteredTasks.map((task, i) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <TaskCard
                  task={task}
                  isParent={isParent}
                  onComplete={() => completeTask(task.id)}
                  onApprove={() => approveTask(task.id)}
                  onReject={() => rejectTask(task.id)}
                />
              </motion.div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
