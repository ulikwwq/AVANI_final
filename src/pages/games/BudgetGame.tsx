import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store';

interface Category {
  id: string;
  name: string;
  emoji: string;
  min: number;
  recommended: number;
}

const categories: Category[] = [
  { id: 'fun', name: 'Развлечения', emoji: '🎮', min: 0, recommended: 20 },
  { id: 'sweets', name: 'Сладости', emoji: '🍬', min: 0, recommended: 10 },
  { id: 'savings', name: 'Копилка', emoji: '🐷', min: 0, recommended: 30 },
  { id: 'gifts', name: 'Подарки', emoji: '🎁', min: 0, recommended: 20 },
  { id: 'school', name: 'Школа', emoji: '📚', min: 0, recommended: 20 },
];

export default function BudgetGame() {
  const navigate = useNavigate();
  const { addGameResult } = useAppStore();
  const totalBudget = 100;
  
  const [allocations, setAllocations] = useState<Record<string, number>>(
    Object.fromEntries(categories.map(c => [c.id, 0]))
  );
  const [showResult, setShowResult] = useState(false);

  const spent = Object.values(allocations).reduce((sum, val) => sum + val, 0);
  const remaining = totalBudget - spent;

  const handleChange = (categoryId: string, value: number) => {
    const newValue = Math.max(0, value);
    const currentSpentOther = spent - allocations[categoryId];
    const maxAllowed = totalBudget - currentSpentOther;
    
    setAllocations(prev => ({
      ...prev,
      [categoryId]: Math.min(newValue, maxAllowed),
    }));
  };

  const calculateScore = () => {
    let score = 0;
    
    // Points for saving (the more, the better up to 40%)
    const savingsPercent = allocations.savings;
    if (savingsPercent >= 30) score += 30;
    else if (savingsPercent >= 20) score += 20;
    else if (savingsPercent >= 10) score += 10;

    // Points for balance (not too much in any category)
    const maxCategory = Math.max(...Object.values(allocations));
    if (maxCategory <= 40) score += 20;
    else if (maxCategory <= 50) score += 10;

    // Points for school supplies
    if (allocations.school >= 15) score += 15;

    // Points for gifts (thinking of others)
    if (allocations.gifts >= 10) score += 15;

    // Points for reasonable entertainment (not too much)
    if (allocations.fun <= 25 && allocations.fun >= 10) score += 10;

    // Points for using full budget
    if (remaining === 0) score += 10;

    return Math.min(100, score);
  };

  const submitBudget = () => {
    setShowResult(true);
  };

  const finishGame = () => {
    const score = calculateScore();
    const coins = Math.floor(score / 5);
    const xp = Math.floor(score / 3);
    
    addGameResult({
      childId: 'child1',
      gameType: 'budget',
      score,
      coinsEarned: coins,
      xpEarned: xp,
    });
    
    navigate('/games');
  };

  const score = calculateScore();

  const getFeedback = () => {
    const feedback = [];
    
    if (allocations.savings >= 30) {
      feedback.push({ type: 'good', text: '🌟 Отличные сбережения! Ты думаешь о будущем.' });
    } else if (allocations.savings < 10) {
      feedback.push({ type: 'tip', text: '💡 Попробуй откладывать хотя бы 20% в копилку.' });
    }

    if (allocations.fun > 40) {
      feedback.push({ type: 'tip', text: '💡 Много на развлечения. Может, часть в копилку?' });
    }

    if (allocations.school >= 15) {
      feedback.push({ type: 'good', text: '📚 Молодец! Учёба важна.' });
    }

    if (allocations.gifts >= 10) {
      feedback.push({ type: 'good', text: '🎁 Здорово, что думаешь о других!' });
    }

    if (allocations.sweets > 20) {
      feedback.push({ type: 'tip', text: '🍬 Много сладостей! Может, поменьше?' });
    }

    return feedback;
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-lg mx-auto">
        <div className="flex items-center justify-between mb-4">
          <Button variant="ghost" onClick={() => navigate('/games')}>← Назад</Button>
          <h1 className="font-fredoka text-xl text-foreground">💰 Строитель бюджета</h1>
          <div />
        </div>

        {!showResult ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="card-avani mb-4">
              <div className="text-center mb-4">
                <p className="text-muted-foreground">Твой месячный бюджет:</p>
                <div className="text-4xl font-fredoka text-primary">{totalBudget} 🪙</div>
              </div>
              
              <div className="flex justify-between items-center p-3 bg-muted rounded-xl">
                <span className="text-muted-foreground">Осталось распределить:</span>
                <span className={`font-bold ${remaining > 0 ? 'text-amber-400' : 'text-success'}`}>
                  {remaining} 🪙
                </span>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              {categories.map((category) => (
                <div key={category.id} className="card-avani">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{category.emoji}</span>
                      <span className="font-medium text-foreground">{category.name}</span>
                    </div>
                    <div className="coin-badge">{allocations[category.id]} 🪙</div>
                  </div>
                  
                  <input
                    type="range"
                    min={0}
                    max={totalBudget}
                    value={allocations[category.id]}
                    onChange={(e) => handleChange(category.id, Number(e.target.value))}
                    className="w-full h-3 bg-muted rounded-full appearance-none cursor-pointer
                             [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 
                             [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full 
                             [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:cursor-pointer"
                  />
                  
                  <div className="flex justify-between mt-1">
                    <button
                      onClick={() => handleChange(category.id, allocations[category.id] - 5)}
                      className="text-sm text-muted-foreground hover:text-foreground px-2"
                    >
                      -5
                    </button>
                    <span className="text-xs text-muted-foreground">
                      Рекомендуется: ~{category.recommended}%
                    </span>
                    <button
                      onClick={() => handleChange(category.id, allocations[category.id] + 5)}
                      className="text-sm text-muted-foreground hover:text-foreground px-2"
                    >
                      +5
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <Button
              variant="gold"
              className="w-full"
              onClick={submitBudget}
              disabled={remaining > 0}
            >
              {remaining > 0 ? `Распредели ещё ${remaining} 🪙` : 'Проверить бюджет'}
            </Button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card-avani text-center"
          >
            <div className="text-6xl mb-4">
              {score >= 80 ? '🏆' : score >= 50 ? '⭐' : '💪'}
            </div>
            <h2 className="font-fredoka text-2xl text-foreground mb-2">
              {score >= 80 ? 'Отличный бюджет!' : score >= 50 ? 'Хороший старт!' : 'Есть куда расти!'}
            </h2>
            <p className="text-xl text-primary mb-4">{score} баллов</p>

            {/* Distribution summary */}
            <div className="grid grid-cols-5 gap-2 mb-4">
              {categories.map((cat) => (
                <div key={cat.id} className="text-center">
                  <div className="text-xl">{cat.emoji}</div>
                  <div className="text-xs text-foreground">{allocations[cat.id]}%</div>
                </div>
              ))}
            </div>

            {/* Feedback */}
            <div className="text-left space-y-2 mb-6">
              {getFeedback().map((fb, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-xl text-sm ${
                    fb.type === 'good' ? 'bg-success/10 text-success' : 'bg-amber-500/10 text-amber-400'
                  }`}
                >
                  {fb.text}
                </div>
              ))}
            </div>

            <div className="flex justify-center gap-4 mb-6">
              <div className="text-center">
                <div className="coin-badge">+{Math.floor(score / 5)} 🪙</div>
                <p className="text-xs text-muted-foreground mt-1">Монеты</p>
              </div>
              <div className="text-center">
                <div className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full">
                  +{Math.floor(score / 3)} XP
                </div>
                <p className="text-xs text-muted-foreground mt-1">Опыт</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setShowResult(false)} className="flex-1">
                Попробовать ещё
              </Button>
              <Button variant="gold" onClick={finishGame} className="flex-1">
                Забрать награду
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
