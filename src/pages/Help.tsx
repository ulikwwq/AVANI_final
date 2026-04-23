import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';

interface Lesson {
  id: string;
  title: string;
  emoji: string;
  content: string;
  tips: string[];
}

const lessons: Lesson[] = [
  {
    id: 'savings',
    title: 'Что такое сбережения?',
    emoji: '🐷',
    content: 'Сбережения — это деньги, которые ты откладываешь на будущее вместо того, чтобы тратить сразу. Это как иметь секретный запас для особых случаев или больших покупок!',
    tips: [
      'Откладывай хотя бы 20% от каждого заработка',
      'Не трогай копилку без важной причины',
      'Сбережения помогают купить что-то большое',
    ],
  },
  {
    id: 'budget',
    title: 'Как планировать бюджет?',
    emoji: '📊',
    content: 'Бюджет — это план, куда пойдут твои деньги. Когда ты знаешь, сколько у тебя есть и на что ты хочешь потратить, легче принимать умные решения!',
    tips: [
      'Записывай все свои доходы и расходы',
      'Раздели деньги на категории: нужное, хочу, копилка',
      'Сначала откладывай, потом трать',
    ],
  },
  {
    id: 'needs-wants',
    title: 'Нужно vs Хочу',
    emoji: '🤔',
    content: 'Нужно — это вещи, без которых сложно: еда, одежда, школьные принадлежности. Хочу — это приятные вещи: игрушки, сладости, игры. Важно различать их!',
    tips: [
      'Перед покупкой спроси: мне это НУЖНО или ХОЧУ?',
      'Сначала оплати нужное, потом думай о хочу',
      'Некоторые "хочу" можно превратить в цели и накопить',
    ],
  },
  {
    id: 'goals',
    title: 'Финансовые цели',
    emoji: '🎯',
    content: 'Финансовая цель — это что-то конкретное, на что ты копишь. Это может быть игрушка, подарок другу или даже большая мечта! Цели помогают не тратить деньги на мелочи.',
    tips: [
      'Поставь конкретную цель с ценой',
      'Раздели большую сумму на маленькие шаги',
      'Отслеживай прогресс — это мотивирует!',
    ],
  },
  {
    id: 'earning',
    title: 'Как заработать?',
    emoji: '💪',
    content: 'Деньги не появляются просто так — их нужно заработать! Ты можешь помогать по дому, учиться хорошо, делать полезные дела. Каждое усилие приносит награду!',
    tips: [
      'Помогай родителям с домашними делами',
      'Учись новому — знания тоже ценны',
      'Качественная работа приносит больше награды',
    ],
  },
  {
    id: 'giving',
    title: 'Делиться — здорово!',
    emoji: '🎁',
    content: 'Часть денег можно потратить на подарки другим или помощь. Это делает нас счастливее и укрепляет дружбу. Щедрость — важная часть финансовой грамотности!',
    tips: [
      'Откладывай немного на подарки друзьям и семье',
      'Помогать другим — это тоже инвестиция',
      'Не обязательно тратить много — важно внимание',
    ],
  },
];

export default function Help() {
  const navigate = useNavigate();
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" onClick={() => navigate(-1)}>← Назад</Button>
          <h1 className="font-fredoka text-2xl text-foreground">📚 Уроки финансов</h1>
        </div>

        <AnimatePresence mode="wait">
          {!selectedLesson ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid gap-4"
            >
              <p className="text-muted-foreground mb-2">
                Изучай финансовую грамотность вместе с AVANI! Выбери урок:
              </p>
              
              {lessons.map((lesson, i) => (
                <motion.button
                  key={lesson.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setSelectedLesson(lesson)}
                  className="card-avani text-left hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">{lesson.emoji}</div>
                    <div>
                      <h3 className="font-fredoka text-lg text-foreground">{lesson.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">{lesson.content}</p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="card-avani"
            >
              <button
                onClick={() => setSelectedLesson(null)}
                className="text-sm text-muted-foreground hover:text-foreground mb-4"
              >
                ← Все уроки
              </button>

              <div className="text-center mb-6">
                <div className="text-6xl mb-3">{selectedLesson.emoji}</div>
                <h2 className="font-fredoka text-2xl text-foreground">{selectedLesson.title}</h2>
              </div>

              <p className="text-foreground mb-6 leading-relaxed">{selectedLesson.content}</p>

              <div className="bg-muted p-4 rounded-xl">
                <h4 className="font-fredoka text-foreground mb-3">💡 Полезные советы:</h4>
                <ul className="space-y-2">
                  {selectedLesson.tips.map((tip, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.15 }}
                      className="flex items-start gap-2 text-muted-foreground"
                    >
                      <span className="text-primary">•</span>
                      <span>{tip}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex gap-3">
                <Button variant="outline" onClick={() => setSelectedLesson(null)} className="flex-1">
                  Другие уроки
                </Button>
                <Button variant="gold" onClick={() => navigate('/games')} className="flex-1">
                  Практиковаться 🎮
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
