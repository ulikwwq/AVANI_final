import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FamilyHeader } from '@/components/FamilyHeader';
import { Button } from '@/components/ui/button';
import { TaskCard } from '@/components/TaskCard';
import { AvatarDisplay } from '@/components/AvatarPicker';
import { CoinsDisplay, XPBar } from '@/components/CoinsDisplay';
import { CreateTaskForm } from '@/components/CreateTaskForm';
import { useAppStore } from '@/store';

export default function ParentDashboard() {
  const navigate = useNavigate();
  const { children, tasks, purchases, shopItems, approveTask, rejectTask, approvePurchase, rejectPurchase } = useAppStore();
  const [showCreateTask, setShowCreateTask] = useState(false);
  const [selectedChildId, setSelectedChildId] = useState(children[0]?.id);

  const selectedChild = children.find(c => c.id === selectedChildId);
  const childTasks = tasks.filter(t => t.childId === selectedChildId);
  const pendingApprovals = childTasks.filter(t => t.status === 'awaiting_approval');
  const pendingPurchases = purchases.filter(p => p.childId === selectedChildId && p.status === 'pending');

  return (
    <div className="min-h-screen bg-background">
      <FamilyHeader />
      
      <main className="container py-6">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Left column - Children */}
          <div className="md:w-1/3 space-y-4">
            <h2 className="font-fredoka text-xl text-foreground">Мои дети</h2>
            
            {children.map((child) => (
              <motion.div
                key={child.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedChildId(child.id)}
                className={`card-avani cursor-pointer transition-colors ${
                  selectedChildId === child.id ? 'border-primary' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <AvatarDisplay avatarId={child.avatarId} size="md" />
                  <div className="flex-1">
                    <h3 className="font-fredoka text-lg text-foreground">{child.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <CoinsDisplay amount={child.balance} size="sm" />
                      <span className="text-xs text-purple-400">Ур. {child.level}</span>
                    </div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); navigate(`/parent/child/${child.id}`); }}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    →
                  </button>
                </div>
              </motion.div>
            ))}

            <Button variant="outline" className="w-full" onClick={() => navigate('/onboarding/parent')}>
              + Добавить ребёнка
            </Button>
          </div>

          {/* Right column - Details */}
          <div className="md:w-2/3 space-y-6">
            {selectedChild && (
              <>
                {/* Child stats */}
                <div className="card-avani">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <AvatarDisplay avatarId={selectedChild.avatarId} size="lg" />
                      <div>
                        <h2 className="font-fredoka text-2xl text-foreground">{selectedChild.name}</h2>
                        <XPBar current={selectedChild.xp} level={selectedChild.level} />
                      </div>
                    </div>
                    <div className="text-right">
                      <CoinsDisplay amount={selectedChild.balance} size="lg" />
                      <p className="text-sm text-muted-foreground mt-1">
                        🐷 Копилка: {selectedChild.piggyBank}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Pending approvals */}
                {(pendingApprovals.length > 0 || pendingPurchases.length > 0) && (
                  <div className="card-avani border-amber-500/50">
                    <h3 className="font-fredoka text-lg text-amber-400 mb-3">
                      ⚠️ Требует подтверждения
                    </h3>
                    
                    {pendingApprovals.map((task) => (
                      <div key={task.id} className="bg-muted p-3 rounded-xl mb-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-foreground font-medium">{task.title}</p>
                            <p className="text-sm text-muted-foreground">Задача выполнена</p>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="success" onClick={() => approveTask(task.id)}>✓</Button>
                            <Button size="sm" variant="outline" onClick={() => rejectTask(task.id)}>✗</Button>
                          </div>
                        </div>
                      </div>
                    ))}

                    {pendingPurchases.map((purchase) => {
                      const item = shopItems.find(i => i.id === purchase.itemId);
                      if (!item) return null;
                      return (
                        <div key={purchase.id} className="bg-muted p-3 rounded-xl mb-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">{item.imageUrl}</span>
                              <div>
                                <p className="text-foreground font-medium">{item.name}</p>
                                <p className="text-sm text-muted-foreground">Покупка: {item.price} 🪙</p>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button size="sm" variant="success" onClick={() => approvePurchase(purchase.id)}>✓</Button>
                              <Button size="sm" variant="outline" onClick={() => rejectPurchase(purchase.id)}>✗</Button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Tasks */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-fredoka text-xl text-foreground">Задачи</h3>
                    <Button variant="gold" size="sm" onClick={() => setShowCreateTask(true)}>
                      + Новая задача
                    </Button>
                  </div>

                  {showCreateTask && (
                    <div className="mb-4">
                      <CreateTaskForm
                        childId={selectedChildId}
                        onSuccess={() => setShowCreateTask(false)}
                        onCancel={() => setShowCreateTask(false)}
                      />
                    </div>
                  )}

                  <div className="space-y-3">
                    {childTasks.length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground">
                        <p className="text-4xl mb-2">📋</p>
                        <p>Задач пока нет. Создайте первую!</p>
                      </div>
                    ) : (
                      childTasks.map((task) => (
                        <TaskCard
                          key={task.id}
                          task={task}
                          isParent
                          onApprove={() => approveTask(task.id)}
                          onReject={() => rejectTask(task.id)}
                        />
                      ))
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
