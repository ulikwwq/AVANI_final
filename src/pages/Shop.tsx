import { useState } from 'react';
import { motion } from 'framer-motion';
import { FamilyHeader } from '@/components/FamilyHeader';
import { ShopItemCard, PurchaseModal } from '@/components/ShopItemCard';
import { CoinsDisplay } from '@/components/CoinsDisplay';
import { useAppStore, ShopItem } from '@/store';

export default function Shop() {
  const { children, shopItems, purchaseItem } = useAppStore();
  const [selectedItem, setSelectedItem] = useState<ShopItem | null>(null);
  const [filter, setFilter] = useState<'all' | 'sticker' | 'avatar' | 'real'>('all');

  const child = children.find(c => c.id === 'child1') || children[0];
  
  const filteredItems = shopItems.filter(item => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  const handlePurchase = () => {
    if (!selectedItem || !child) return;
    purchaseItem(child.id, selectedItem.id);
    setSelectedItem(null);
  };

  if (!child) return null;

  const filters = [
    { key: 'all', label: 'Все', icon: '🛒' },
    { key: 'sticker', label: 'Стикеры', icon: '⭐' },
    { key: 'avatar', label: 'Аватары', icon: '👑' },
    { key: 'real', label: 'Реальные', icon: '🎁' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <FamilyHeader />
      
      <main className="container py-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-fredoka text-2xl text-foreground">🛒 Магазин</h1>
          <CoinsDisplay amount={child.balance} size="lg" />
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key as typeof filter)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-2 ${
                filter === f.key
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              <span>{f.icon}</span>
              {f.label}
            </button>
          ))}
        </div>

        {/* Items grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
            >
              <ShopItemCard
                item={item}
                balance={child.balance}
                onPurchase={() => setSelectedItem(item)}
              />
            </motion.div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-4xl mb-3">🏪</p>
            <p className="text-muted-foreground">В этой категории пока нет товаров</p>
          </div>
        )}

        {/* Purchase Modal */}
        {selectedItem && (
          <PurchaseModal
            item={selectedItem}
            onConfirm={handlePurchase}
            onCancel={() => setSelectedItem(null)}
          />
        )}
      </main>
    </div>
  );
}
