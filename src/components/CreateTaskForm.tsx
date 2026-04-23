import { useState } from 'react';
import { Button } from './ui/button';
import { useAppStore } from '@/store';

interface CreateTaskFormProps {
  childId: string;
  onSuccess: () => void;
  onCancel: () => void;
}

export function CreateTaskForm({ childId, onSuccess, onCancel }: CreateTaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [coins, setCoins] = useState(10);
  const [xp, setXp] = useState(10);

  const createTask = useAppStore((s) => s.createTask);

  const presets = [
    { title: 'Убрать комнату', description: 'Навести порядок', coins: 20, xp: 15 },
    { title: 'Помыть посуду', description: 'После ужина', coins: 15, xp: 10 },
    { title: 'Сделать уроки', description: 'Все домашние задания', coins: 30, xp: 25 },
    { title: 'Погулять с собакой', description: '20 минут', coins: 15, xp: 10 },
  ];

  const handleSubmit = () => {
    if (!title.trim()) return;
    createTask({ title, description, coins, xp, childId });
    onSuccess();
  };

  const applyPreset = (preset: typeof presets[0]) => {
    setTitle(preset.title);
    setDescription(preset.description);
    setCoins(preset.coins);
    setXp(preset.xp);
  };

  return (
    <div className="card-avani max-w-md mx-auto">
      <h2 className="font-fredoka text-2xl text-foreground mb-4">Новая задача</h2>

      <div className="mb-4">
        <label className="text-sm text-muted-foreground mb-2 block">Быстрый выбор:</label>
        <div className="flex flex-wrap gap-2">
          {presets.map((preset, i) => (
            <button
              key={i}
              onClick={() => applyPreset(preset)}
              className="text-xs bg-muted hover:bg-muted/80 text-foreground px-3 py-1.5 rounded-full transition-colors"
            >
              {preset.title}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-sm text-muted-foreground mb-1 block">Название</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Что нужно сделать?"
            className="w-full bg-muted text-foreground px-4 py-3 rounded-xl border border-border focus:outline-none focus:border-primary transition-colors"
          />
        </div>

        <div>
          <label className="text-sm text-muted-foreground mb-1 block">Описание</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Подробности задачи..."
            rows={2}
            className="w-full bg-muted text-foreground px-4 py-3 rounded-xl border border-border focus:outline-none focus:border-primary transition-colors resize-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-muted-foreground mb-1 block">🪙 Монеты</label>
            <input
              type="number"
              value={coins}
              onChange={(e) => setCoins(Number(e.target.value))}
              min={1}
              max={100}
              className="w-full bg-muted text-foreground px-4 py-3 rounded-xl border border-border focus:outline-none focus:border-primary transition-colors"
            />
          </div>
          <div>
            <label className="text-sm text-muted-foreground mb-1 block">⭐ XP</label>
            <input
              type="number"
              value={xp}
              onChange={(e) => setXp(Number(e.target.value))}
              min={1}
              max={50}
              className="w-full bg-muted text-foreground px-4 py-3 rounded-xl border border-border focus:outline-none focus:border-primary transition-colors"
            />
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <Button onClick={onCancel} variant="outline" className="flex-1">
            Отмена
          </Button>
          <Button onClick={handleSubmit} variant="gold" className="flex-1">
            Создать задачу
          </Button>
        </div>
      </div>
    </div>
  );
}
