import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { ShopItem } from '@/store';

interface ShopItemCardProps {
  item: ShopItem;
  balance: number;
  onPurchase: () => void;
}

export function ShopItemCard({ item, balance, onPurchase }: ShopItemCardProps) {
  const canAfford = balance >= item.price;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
      className="card-avani relative overflow-hidden"
    >
      {item.isReal && (
        <div className="absolute top-2 right-2 text-xs bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full">
          Реальный приз
        </div>
      )}
      
      <div className="text-center mb-3">
        <div className="text-5xl mb-2">{item.imageUrl}</div>
        <h3 className="font-fredoka text-lg text-foreground">{item.name}</h3>
        <p className="text-sm text-muted-foreground">{item.description}</p>
      </div>

      <div className="flex items-center justify-between mt-4">
        <div className="coin-badge">🪙 {item.price}</div>
        <Button
          onClick={onPurchase}
          variant={canAfford ? 'gold' : 'outline'}
          size="sm"
          disabled={!canAfford}
        >
          {canAfford ? 'Купить' : 'Не хватает'}
        </Button>
      </div>

      {item.isReal && (
        <p className="text-xs text-muted-foreground mt-2 text-center">
          💡 Требует подтверждения родителя
        </p>
      )}
    </motion.div>
  );
}

interface PurchaseModalProps {
  item: ShopItem;
  onConfirm: () => void;
  onCancel: () => void;
}

export function PurchaseModal({ item, onConfirm, onCancel }: PurchaseModalProps) {
  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card-avani max-w-sm w-full text-center"
      >
        <div className="text-6xl mb-4">{item.imageUrl}</div>
        <h2 className="font-fredoka text-2xl text-foreground mb-2">Купить {item.name}?</h2>
        <p className="text-muted-foreground mb-4">{item.description}</p>
        
        <div className="flex justify-center mb-4">
          <div className="coin-badge text-lg">🪙 {item.price}</div>
        </div>

        {item.isReal && (
          <p className="text-sm text-amber-400 bg-amber-400/10 px-3 py-2 rounded-xl mb-4">
            ⚠️ Реальный приз — родитель должен подтвердить покупку
          </p>
        )}

        <div className="flex gap-3">
          <Button onClick={onCancel} variant="outline" className="flex-1">
            Отмена
          </Button>
          <Button onClick={onConfirm} variant="gold" className="flex-1">
            Подтвердить
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
