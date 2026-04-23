import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store';

interface Question {
  id: number;
  scenario: string;
  item: string;
  price: number;
  goalName: string;
  goalRemaining: number;
  saveOption: { text: string; explanation: string };
  spendOption: { text: string; explanation: string };
  correctAnswer: 'save' | 'spend';
}

const questions: Question[] = [
  {
    id: 1,
    scenario: 'Ты копишь на новую книгу (осталось 50 монет). Видишь конфету за 10 монет.',
    item: '🍬',
    price: 10,
    goalName: '📚 Книга',
    goalRemaining: 50,
    saveOption: { text: 'Отложить', explanation: 'Отлично! Ты ближе к цели на 10 монет!' },
    spendOption: { text: 'Купить конфету', explanation: 'Конфета вкусная, но цель отдалилась...' },
    correctAnswer: 'save',
  },
  {
    id: 2,
    scenario: 'У тебя день рождения друга. Подарок стоит 30 монет, у тебя 100.',
    item: '🎁',
    price: 30,
    goalName: '🎂 Подарок другу',
    goalRemaining: 30,
    saveOption: { text: 'Не покупать', explanation: 'Друг расстроится без подарка...' },
    spendOption: { text: 'Купить подарок', explanation: 'Прекрасно! Друзья важны, и у тебя ещё 70 монет!' },
    correctAnswer: 'spend',
  },
  {
    id: 3,
    scenario: 'Видишь крутую наклейку за 20 монет. Копишь на игру (осталось 80 монет).',
    item: '✨',
    price: 20,
    goalName: '🎮 Игра',
    goalRemaining: 80,
    saveOption: { text: 'Сохранить', explanation: 'Молодец! Игра важнее случайной покупки!' },
    spendOption: { text: 'Купить наклейку', explanation: 'Наклейка классная, но игра теперь дальше...' },
    correctAnswer: 'save',
  },
  {
    id: 4,
    scenario: 'Нужны карандаши для уроков. Они стоят 15 монет.',
    item: '✏️',
    price: 15,
    goalName: '📝 Учёба',
    goalRemaining: 15,
    saveOption: { text: 'Не покупать', explanation: 'Без карандашей сложно учиться...' },
    spendOption: { text: 'Купить', explanation: 'Правильно! Нужные вещи важнее копилки!' },
    correctAnswer: 'spend',
  },
  {
    id: 5,
    scenario: 'Видишь игрушку за 50 монет. У тебя 60, копишь на велосипед (нужно 500).',
    item: '🧸',
    price: 50,
    goalName: '🚲 Велосипед',
    goalRemaining: 450,
    saveOption: { text: 'Отложить', explanation: 'Супер! Ты на пути к большой цели!' },
    spendOption: { text: 'Купить игрушку', explanation: 'Весело, но велосипед теперь очень далеко...' },
    correctAnswer: 'save',
  },
];

export default function PuzzleGame() {
  const navigate = useNavigate();
  const { addGameResult } = useAppStore();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [lastAnswer, setLastAnswer] = useState<{ correct: boolean; explanation: string } | null>(null);
  const [gameEnded, setGameEnded] = useState(false);

  const question = questions[currentQuestion];

  const handleAnswer = (answer: 'save' | 'spend') => {
    const isCorrect = answer === question.correctAnswer;
    const explanation = answer === 'save' ? question.saveOption.explanation : question.spendOption.explanation;
    
    if (isCorrect) setScore(s => s + 1);
    setLastAnswer({ correct: isCorrect, explanation });
    setShowResult(true);
  };

  const nextQuestion = () => {
    setShowResult(false);
    setLastAnswer(null);
    
    if (currentQuestion + 1 >= questions.length) {
      setGameEnded(true);
    } else {
      setCurrentQuestion(c => c + 1);
    }
  };

  const finishGame = () => {
    const coins = score * 5;
    const xp = score * 7;
    
    addGameResult({
      childId: 'child1',
      gameType: 'puzzle',
      score,
      coinsEarned: coins,
      xpEarned: xp,
    });
    
    navigate('/games');
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-lg mx-auto">
        <div className="flex items-center justify-between mb-4">
          <Button variant="ghost" onClick={() => navigate('/games')}>← Назад</Button>
          <h1 className="font-fredoka text-xl text-foreground">🧩 Копить или тратить?</h1>
          <div className="text-sm text-muted-foreground">{currentQuestion + 1}/{questions.length}</div>
        </div>

        {!gameEnded ? (
          <AnimatePresence mode="wait">
            {!showResult ? (
              <motion.div
                key={`question-${currentQuestion}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="card-avani"
              >
                <div className="text-center mb-6">
                  <div className="text-6xl mb-4">{question.item}</div>
                  <p className="text-lg text-foreground mb-4">{question.scenario}</p>
                  
                  <div className="bg-muted p-3 rounded-xl mb-4">
                    <p className="text-sm text-muted-foreground">Твоя цель:</p>
                    <p className="font-fredoka text-foreground">{question.goalName}</p>
                    <p className="text-sm text-amber-400">Осталось: {question.goalRemaining} 🪙</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full h-auto py-4 flex-col"
                    onClick={() => handleAnswer('save')}
                  >
                    <span className="text-2xl mb-1">🐷</span>
                    <span>{question.saveOption.text}</span>
                  </Button>
                  
                  <Button
                    variant="outline"
                    className="w-full h-auto py-4 flex-col"
                    onClick={() => handleAnswer('spend')}
                  >
                    <span className="text-2xl mb-1">{question.item}</span>
                    <span>{question.spendOption.text} ({question.price} 🪙)</span>
                  </Button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="card-avani text-center py-8"
              >
                <div className="text-6xl mb-4">
                  {lastAnswer?.correct ? '✅' : '💡'}
                </div>
                <h3 className={`font-fredoka text-2xl mb-2 ${lastAnswer?.correct ? 'text-success' : 'text-amber-400'}`}>
                  {lastAnswer?.correct ? 'Правильно!' : 'Интересный выбор!'}
                </h3>
                <p className="text-muted-foreground mb-6">{lastAnswer?.explanation}</p>
                
                <Button variant="gold" onClick={nextQuestion}>
                  {currentQuestion + 1 >= questions.length ? 'Результаты' : 'Дальше →'}
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card-avani text-center py-12"
          >
            <div className="text-6xl mb-4">🏆</div>
            <h2 className="font-fredoka text-2xl text-foreground mb-2">Игра окончена!</h2>
            <p className="text-xl text-primary mb-4">{score} из {questions.length} правильных</p>
            
            <div className="flex justify-center gap-4 mb-6">
              <div className="text-center">
                <div className="coin-badge">+{score * 5} 🪙</div>
                <p className="text-xs text-muted-foreground mt-1">Монеты</p>
              </div>
              <div className="text-center">
                <div className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full">+{score * 7} XP</div>
                <p className="text-xs text-muted-foreground mt-1">Опыт</p>
              </div>
            </div>

            <div className="bg-muted p-4 rounded-xl mb-6 text-left">
              <p className="text-sm text-foreground font-medium mb-2">💡 Что мы узнали:</p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Откладывать на большие цели — умно!</li>
                <li>• Иногда тратить нужно (подарки, учёба)</li>
                <li>• Импульсивные покупки отдаляют мечты</li>
              </ul>
            </div>

            <Button variant="gold" onClick={finishGame} size="lg">
              Забрать награду
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
