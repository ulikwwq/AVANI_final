import { useState } from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Message, useAppStore } from '@/store';

interface MessageBubbleProps {
  message: Message;
  isOwn: boolean;
}

function MessageBubble({ message, isOwn }: MessageBubbleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn('flex', isOwn ? 'justify-end' : 'justify-start')}
    >
      <div
        className={cn(
          'max-w-[80%] px-4 py-2 rounded-2xl',
          isOwn
            ? 'bg-primary text-primary-foreground rounded-br-sm'
            : 'bg-muted text-foreground rounded-bl-sm'
        )}
      >
        {message.type === 'notification' && (
          <span className="text-xs opacity-70 block mb-1">📢 Уведомление</span>
        )}
        {message.type === 'task' && (
          <span className="text-xs opacity-70 block mb-1">📋 Новая задача</span>
        )}
        {message.type === 'invite' && (
          <span className="text-xs opacity-70 block mb-1">🎮 Приглашение в игру</span>
        )}
        <p className="text-sm">{message.content}</p>
        <span className={cn('text-xs block mt-1', isOwn ? 'opacity-70' : 'text-muted-foreground')}>
          {new Date(message.createdAt).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </motion.div>
  );
}

interface ChatThreadProps {
  messages: Message[];
  currentUserId: string;
  receiverId: string;
}

export function ChatThread({ messages, currentUserId, receiverId }: ChatThreadProps) {
  const [newMessage, setNewMessage] = useState('');
  const sendMessage = useAppStore((s) => s.sendMessage);

  const handleSend = () => {
    if (!newMessage.trim()) return;
    sendMessage({
      senderId: currentUserId,
      receiverId,
      content: newMessage,
      type: 'text',
    });
    setNewMessage('');
  };

  const emojis = ['❤️', '👍', '🎉', '⭐', '🔥', '😊'];

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto space-y-3 p-4">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} isOwn={msg.senderId === currentUserId} />
        ))}
      </div>

      <div className="border-t border-border p-4">
        <div className="flex gap-2 mb-3">
          {emojis.map((emoji) => (
            <button
              key={emoji}
              onClick={() => setNewMessage((prev) => prev + emoji)}
              className="text-xl hover:scale-125 transition-transform"
            >
              {emoji}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Напиши сообщение..."
            className="flex-1 bg-muted text-foreground px-4 py-2 rounded-2xl border border-border focus:outline-none focus:border-primary transition-colors"
          />
          <Button onClick={handleSend} variant="gold" size="icon" className="shrink-0">
            →
          </Button>
        </div>
      </div>
    </div>
  );
}
