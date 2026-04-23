import { cn } from '@/lib/utils';

const avatars = [
  { id: 1, emoji: '🦊', name: 'Лисёнок', bg: 'from-orange-500 to-amber-400' },
  { id: 2, emoji: '🐼', name: 'Панда', bg: 'from-gray-600 to-gray-400' },
  { id: 3, emoji: '🦁', name: 'Львёнок', bg: 'from-amber-600 to-yellow-400' },
  { id: 4, emoji: '🐰', name: 'Зайчик', bg: 'from-pink-400 to-rose-300' },
  { id: 5, emoji: '🦄', name: 'Единорог', bg: 'from-purple-500 to-pink-400' },
  { id: 6, emoji: '🐸', name: 'Лягушонок', bg: 'from-green-500 to-emerald-400' },
];

interface AvatarPickerProps {
  selectedId: number | null;
  onSelect: (id: number) => void;
}

export function AvatarPicker({ selectedId, onSelect }: AvatarPickerProps) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {avatars.map((avatar) => (
        <button
          key={avatar.id}
          onClick={() => onSelect(avatar.id)}
          className={cn(
            'relative flex flex-col items-center gap-2 p-4 rounded-2xl transition-all duration-300',
            'hover:scale-105 hover:-translate-y-1',
            selectedId === avatar.id
              ? 'ring-4 ring-primary shadow-[0_0_30px_hsl(48_100%_50%/0.5)]'
              : 'bg-card hover:bg-card/80'
          )}
        >
          <div
            className={cn(
              'w-16 h-16 rounded-full flex items-center justify-center text-3xl',
              'bg-gradient-to-br',
              avatar.bg
            )}
          >
            {avatar.emoji}
          </div>
          <span className="text-sm font-medium text-foreground">{avatar.name}</span>
          {selectedId === avatar.id && (
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm">
              ✓
            </div>
          )}
        </button>
      ))}
    </div>
  );
}

export function AvatarDisplay({ avatarId, size = 'md' }: { avatarId: number; size?: 'sm' | 'md' | 'lg' }) {
  const avatar = avatars.find(a => a.id === avatarId) || avatars[0];
  const sizeClasses = {
    sm: 'w-10 h-10 text-xl',
    md: 'w-14 h-14 text-2xl',
    lg: 'w-20 h-20 text-4xl',
  };

  return (
    <div className="avatar-ring">
      <div
        className={cn(
          'rounded-full flex items-center justify-center bg-gradient-to-br',
          avatar.bg,
          sizeClasses[size]
        )}
      >
        {avatar.emoji}
      </div>
    </div>
  );
}
