import { motion } from 'framer-motion';
import { FamilyHeader } from '@/components/FamilyHeader';
import { ChatThread } from '@/components/ChatThread';
import { useAppStore } from '@/store';

export default function Chat() {
  const { user, messages } = useAppStore();
  
  if (!user) return null;

  const isParent = user.role === 'parent';
  const currentUserId = isParent ? 'parent1' : 'child1';
  const receiverId = isParent ? 'child1' : 'parent1';
  
  // Filter messages between current user and receiver
  const threadMessages = messages.filter(
    m => (m.senderId === currentUserId && m.receiverId === receiverId) ||
         (m.senderId === receiverId && m.receiverId === currentUserId)
  ).sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <FamilyHeader />
      
      <main className="flex-1 container py-4 flex flex-col max-w-2xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="text-3xl">{isParent ? '🧒' : '👨‍👩‍👧'}</div>
          <div>
            <h1 className="font-fredoka text-xl text-foreground">
              {isParent ? 'Чат с Алисой' : 'Чат с родителями'}
            </h1>
            <p className="text-sm text-muted-foreground">Семейный чат</p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex-1 card-avani flex flex-col overflow-hidden"
          style={{ minHeight: '60vh' }}
        >
          <ChatThread
            messages={threadMessages}
            currentUserId={currentUserId}
            receiverId={receiverId}
          />
        </motion.div>

        <div className="mt-4 p-3 bg-muted rounded-xl">
          <p className="text-xs text-muted-foreground text-center">
            💡 В этом чате вы можете общаться, отправлять задачи и приглашать в игры!
          </p>
        </div>
      </main>
    </div>
  );
}
