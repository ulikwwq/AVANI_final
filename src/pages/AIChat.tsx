import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FamilyHeader } from '@/components/FamilyHeader';
import { useAppStore } from '@/store';
import { Send, Sparkles, RotateCcw } from 'lucide-react';

interface AIMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY || '';
const GROQ_MODEL = 'llama-3.3-70b-versatile';

const SYSTEM_PROMPT = `Ты — Авани, дружелюбный финансовый наставник для детей в приложении Avani Coin Quest. 
Ты помогаешь детям понять ценность денег, объясняешь как копить, зарабатывать монеты за задачи и мудро тратить.
Отвечай просто, весело и понятно для детей 6-14 лет. Используй emoji. 
Отвечай на языке пользователя (русский или другой). 
Давай советы про: как копить на мечту, зачем выполнять задачи, как планировать расходы, что такое бюджет.
Будь позитивным и поддерживающим!`;

const QUICK_QUESTIONS = [
  { emoji: '💰', text: 'Как копить на мечту?' },
  { emoji: '📋', text: 'Зачем выполнять задачи?' },
  { emoji: '🤔', text: 'Что такое бюджет?' },
  { emoji: '🏦', text: 'Как работает копилка?' },
];

export default function AIChat() {
  const { user } = useAppStore();
  const [messages, setMessages] = useState<AIMessage[]>([
    {
      id: '0',
      role: 'assistant',
      content: `Привет${user ? ', ' + user.name : ''}! 👋 Я Авани — твой финансовый помощник! 🌟\n\nЯ помогу тебе разобраться в мире денег: как копить, зарабатывать монеты и исполнять мечты! Спрашивай всё что хочешь 💬`,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: AIMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: text.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.slice(-10).map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: GROQ_MODEL,
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...history,
            { role: 'user', content: text.trim() },
          ],
          max_tokens: 512,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        throw new Error(`Groq API error: ${response.status}`);
      }

      const data = await response.json();
      const aiText = data.choices?.[0]?.message?.content || 'Извини, не смог ответить 😅';

      const aiMessage: AIMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiText,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error('Groq error:', error);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: 'Ой, что-то пошло не так 😅 Проверь подключение к интернету и попробуй снова!',
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const resetChat = () => {
    setMessages([
      {
        id: '0',
        role: 'assistant',
        content: `Привет${user ? ', ' + user.name : ''}! 👋 Я Авани — твой финансовый помощник! 🌟\n\nЯ помогу тебе разобраться в мире денег: как копить, зарабатывать монеты и исполнять мечты! Спрашивай всё что хочешь 💬`,
        timestamp: new Date(),
      },
    ]);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <FamilyHeader />

      <main className="flex-1 flex flex-col w-full max-w-2xl mx-auto px-3 sm:px-4 pb-4">
        {/* Header */}
        <div className="flex items-center justify-between py-3 sm:py-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-xl sm:text-2xl shadow-lg">
              🤖
            </div>
            <div>
              <h1 className="font-fredoka text-base sm:text-xl text-foreground flex items-center gap-1">
                Авани AI
                <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400" />
              </h1>
              <p className="text-xs text-muted-foreground">Финансовый наставник</p>
            </div>
          </div>
          <button
            onClick={resetChat}
            className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
            title="Начать заново"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Quick questions — shown only when just greeting */}
        {messages.length === 1 && (
          <div className="grid grid-cols-2 gap-2 mb-3">
            {QUICK_QUESTIONS.map((q) => (
              <button
                key={q.text}
                onClick={() => sendMessage(q.text)}
                className="flex items-center gap-2 px-3 py-2.5 rounded-2xl bg-muted hover:bg-primary/10 border border-border hover:border-primary/30 text-left transition-all text-xs sm:text-sm font-medium text-foreground"
              >
                <span className="text-lg">{q.emoji}</span>
                <span className="leading-tight">{q.text}</span>
              </button>
            ))}
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-3 mb-3 min-h-0" style={{ maxHeight: 'calc(100vh - 280px)' }}>
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-sm mr-2 mt-1 shrink-0">
                    🤖
                  </div>
                )}
                <div
                  className={`max-w-[80%] sm:max-w-[75%] px-3 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-primary text-primary-foreground rounded-br-sm'
                      : 'bg-muted text-foreground rounded-bl-sm'
                  }`}
                >
                  {msg.content.split('\n').map((line, i) => (
                    <span key={i}>
                      {line}
                      {i < msg.content.split('\n').length - 1 && <br />}
                    </span>
                  ))}
                  <div className={`text-[10px] mt-1 ${msg.role === 'user' ? 'opacity-60' : 'text-muted-foreground'}`}>
                    {msg.timestamp.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Loading indicator */}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-sm mr-2 mt-1 shrink-0">
                🤖
              </div>
              <div className="bg-muted px-4 py-3 rounded-2xl rounded-bl-sm">
                <div className="flex gap-1 items-center">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 rounded-full bg-muted-foreground"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2 }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="bg-muted/50 backdrop-blur rounded-2xl border border-border p-2 sm:p-3">
          <div className="flex gap-2 items-end">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Спроси что-нибудь..."
              rows={1}
              className="flex-1 bg-transparent text-foreground text-sm placeholder:text-muted-foreground resize-none focus:outline-none max-h-28 py-1.5 px-1"
              style={{ minHeight: '36px' }}
              onInput={(e) => {
                const target = e.target as HTMLTextAreaElement;
                target.style.height = 'auto';
                target.style.height = Math.min(target.scrollHeight, 112) + 'px';
              }}
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || isLoading}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center transition-all hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
