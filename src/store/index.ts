import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Types
export type UserRole = 'parent' | 'child';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatarId?: number;
}

export interface Child {
  id: string;
  name: string;
  avatarId: number;
  balance: number;
  piggyBank: number;
  xp: number;
  level: number;
  parentId: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  coins: number;
  xp: number;
  childId: string;
  status: 'pending' | 'completed' | 'awaiting_approval' | 'approved';
  createdAt: string;
  completedAt?: string;
}

export interface Goal {
  id: string;
  childId: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  imageUrl?: string;
}

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  isReal: boolean;
  category: 'sticker' | 'avatar' | 'real';
}

export interface Purchase {
  id: string;
  childId: string;
  itemId: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  type: 'text' | 'task' | 'invite' | 'notification';
  createdAt: string;
}

export interface GameResult {
  id: string;
  childId: string;
  gameType: 'catch' | 'draw' | 'puzzle' | 'budget';
  score: number;
  coinsEarned: number;
  xpEarned: number;
  playedAt: string;
}

export interface Allowance {
  id: string;
  childId: string;
  amount: number;
  frequency: 'weekly' | 'monthly';
  lastPaid: string;
  isActive: boolean;
}

// Store interface
interface AppState {
  // Auth
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string, name: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  setUser: (user: User) => void;

  // Children
  children: Child[];
  selectedChild: Child | null;
  addChild: (child: Omit<Child, 'id'>) => void;
  selectChild: (id: string) => void;
  updateChildBalance: (childId: string, amount: number) => void;
  updateChildXP: (childId: string, xp: number) => void;
  transferToPiggy: (childId: string, amount: number) => void;

  // Tasks
  tasks: Task[];
  createTask: (task: Omit<Task, 'id' | 'status' | 'createdAt'>) => void;
  completeTask: (taskId: string) => void;
  approveTask: (taskId: string) => void;
  rejectTask: (taskId: string) => void;

  // Goals
  goals: Goal[];
  createGoal: (goal: Omit<Goal, 'id' | 'currentAmount'>) => void;
  contributeToGoal: (goalId: string, amount: number) => void;

  // Shop
  shopItems: ShopItem[];
  purchases: Purchase[];
  purchaseItem: (childId: string, itemId: string) => void;
  approvePurchase: (purchaseId: string) => void;
  rejectPurchase: (purchaseId: string) => void;

  // Games
  gameResults: GameResult[];
  addGameResult: (result: Omit<GameResult, 'id' | 'playedAt'>) => void;

  // Chat
  messages: Message[];
  sendMessage: (message: Omit<Message, 'id' | 'createdAt'>) => void;

  // Allowance
  allowances: Allowance[];
  setAllowance: (allowance: Omit<Allowance, 'id' | 'lastPaid'>) => void;

  // UI
  showSuccessPopup: boolean;
  successMessage: string;
  triggerSuccess: (message: string) => void;
  hideSuccess: () => void;
}

// Mock data
const mockShopItems: ShopItem[] = [
  { id: '1', name: 'Звёздный стикер', description: 'Сияющая звезда для твоего профиля', price: 50, imageUrl: '⭐', isReal: false, category: 'sticker' },
  { id: '2', name: 'Радужный стикер', description: 'Красочная радуга', price: 75, imageUrl: '🌈', isReal: false, category: 'sticker' },
  { id: '3', name: 'Корона аватара', description: 'Золотая корона для аватара', price: 200, imageUrl: '👑', isReal: false, category: 'avatar' },
  { id: '4', name: 'Суперплащ', description: 'Крутой плащ супергероя', price: 150, imageUrl: '🦸', isReal: false, category: 'avatar' },
  { id: '5', name: 'Мороженое', description: 'Настоящее мороженое!', price: 100, imageUrl: '🍦', isReal: true, category: 'real' },
  { id: '6', name: 'Игрушка', description: 'Небольшая игрушка', price: 500, imageUrl: '🧸', isReal: true, category: 'real' },
  { id: '7', name: 'Поход в кино', description: 'Билет в кино', price: 800, imageUrl: '🎬', isReal: true, category: 'real' },
  { id: '8', name: 'Ракетный стикер', description: 'К звёздам!', price: 60, imageUrl: '🚀', isReal: false, category: 'sticker' },
];

const generateId = () => Math.random().toString(36).substr(2, 9);

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Auth
      user: null,
      isAuthenticated: false,
      login: async (email, password) => {
        // Mock login
        await new Promise(r => setTimeout(r, 500));
        if (email === 'parent@avani.test') {
          set({
            user: { id: 'parent1', email, name: 'Родитель', role: 'parent' },
            isAuthenticated: true,
          });
          return true;
        }
        if (email === 'kid@avani.test') {
          set({
            user: { id: 'child1', email, name: 'Алиса', role: 'child', avatarId: 1 },
            isAuthenticated: true,
          });
          return true;
        }
        return false;
      },
      signup: async (email, password, name, role) => {
        await new Promise(r => setTimeout(r, 500));
        const user: User = {
          id: generateId(),
          email,
          name,
          role,
        };
        set({ user, isAuthenticated: true });
        return true;
      },
      logout: () => set({ user: null, isAuthenticated: false }),
      setUser: (user) => set({ user, isAuthenticated: true }),

      // Children
      children: [
        { id: 'child1', name: 'Алиса', avatarId: 1, balance: 150, piggyBank: 50, xp: 45, level: 1, parentId: 'parent1' },
      ],
      selectedChild: null,
      addChild: (child) => set((state) => ({
        children: [...state.children, { ...child, id: generateId() }],
      })),
      selectChild: (id) => set((state) => ({
        selectedChild: state.children.find(c => c.id === id) || null,
      })),
      updateChildBalance: (childId, amount) => set((state) => ({
        children: state.children.map(c =>
          c.id === childId ? { ...c, balance: c.balance + amount } : c
        ),
      })),
      updateChildXP: (childId, xp) => set((state) => ({
        children: state.children.map(c => {
          if (c.id !== childId) return c;
          const newXP = c.xp + xp;
          const newLevel = Math.floor(newXP / 100) + 1;
          return { ...c, xp: newXP, level: newLevel };
        }),
      })),
      transferToPiggy: (childId, amount) => set((state) => ({
        children: state.children.map(c =>
          c.id === childId
            ? { ...c, balance: c.balance - amount, piggyBank: c.piggyBank + amount }
            : c
        ),
      })),

      // Tasks
      tasks: [
        { id: 't1', title: 'Убрать комнату', description: 'Навести порядок в своей комнате', coins: 20, xp: 15, childId: 'child1', status: 'pending', createdAt: new Date().toISOString() },
        { id: 't2', title: 'Помыть посуду', description: 'Помочь с посудой после ужина', coins: 15, xp: 10, childId: 'child1', status: 'pending', createdAt: new Date().toISOString() },
      ],
      createTask: (task) => set((state) => ({
        tasks: [...state.tasks, { ...task, id: generateId(), status: 'pending', createdAt: new Date().toISOString() }],
      })),
      completeTask: (taskId) => set((state) => ({
        tasks: state.tasks.map(t =>
          t.id === taskId ? { ...t, status: 'awaiting_approval', completedAt: new Date().toISOString() } : t
        ),
      })),
      approveTask: (taskId) => {
        const state = get();
        const task = state.tasks.find(t => t.id === taskId);
        if (!task) return;
        
        set({
          tasks: state.tasks.map(t =>
            t.id === taskId ? { ...t, status: 'approved' } : t
          ),
        });
        state.updateChildBalance(task.childId, task.coins);
        state.updateChildXP(task.childId, task.xp);
        state.triggerSuccess(`+${task.coins} монет и +${task.xp} XP!`);
      },
      rejectTask: (taskId) => set((state) => ({
        tasks: state.tasks.map(t =>
          t.id === taskId ? { ...t, status: 'pending', completedAt: undefined } : t
        ),
      })),

      // Goals
      goals: [
        { id: 'g1', childId: 'child1', title: 'Новый мяч', targetAmount: 300, currentAmount: 80, imageUrl: '⚽' },
      ],
      createGoal: (goal) => set((state) => ({
        goals: [...state.goals, { ...goal, id: generateId(), currentAmount: 0 }],
      })),
      contributeToGoal: (goalId, amount) => {
        const state = get();
        const goal = state.goals.find(g => g.id === goalId);
        if (!goal) return;
        
        const child = state.children.find(c => c.id === goal.childId);
        if (!child || child.balance < amount) return;

        set({
          goals: state.goals.map(g =>
            g.id === goalId ? { ...g, currentAmount: g.currentAmount + amount } : g
          ),
        });
        state.updateChildBalance(goal.childId, -amount);
      },

      // Shop
      shopItems: mockShopItems,
      purchases: [],
      purchaseItem: (childId, itemId) => {
        const state = get();
        const item = state.shopItems.find(i => i.id === itemId);
        const child = state.children.find(c => c.id === childId);
        if (!item || !child || child.balance < item.price) return;

        if (item.isReal) {
          // Requires approval
          set({
            purchases: [...state.purchases, {
              id: generateId(),
              childId,
              itemId,
              status: 'pending',
              createdAt: new Date().toISOString(),
            }],
          });
        } else {
          // Instant purchase for virtual items
          state.updateChildBalance(childId, -item.price);
          state.triggerSuccess(`Куплено: ${item.name}!`);
        }
      },
      approvePurchase: (purchaseId) => {
        const state = get();
        const purchase = state.purchases.find(p => p.id === purchaseId);
        if (!purchase) return;
        
        const item = state.shopItems.find(i => i.id === purchase.itemId);
        if (!item) return;

        set({
          purchases: state.purchases.map(p =>
            p.id === purchaseId ? { ...p, status: 'approved' } : p
          ),
        });
        state.updateChildBalance(purchase.childId, -item.price);
      },
      rejectPurchase: (purchaseId) => set((state) => ({
        purchases: state.purchases.map(p =>
          p.id === purchaseId ? { ...p, status: 'rejected' } : p
        ),
      })),

      // Games
      gameResults: [],
      addGameResult: (result) => {
        const state = get();
        set({
          gameResults: [...state.gameResults, { ...result, id: generateId(), playedAt: new Date().toISOString() }],
        });
        state.updateChildBalance(result.childId, result.coinsEarned);
        state.updateChildXP(result.childId, result.xpEarned);
        state.triggerSuccess(`+${result.coinsEarned} монет и +${result.xpEarned} XP!`);
      },

      // Chat
      messages: [
        { id: 'm1', senderId: 'parent1', receiverId: 'child1', content: 'Привет! Как дела?', type: 'text', createdAt: new Date(Date.now() - 3600000).toISOString() },
        { id: 'm2', senderId: 'child1', receiverId: 'parent1', content: 'Отлично! Сделала уроки 📚', type: 'text', createdAt: new Date(Date.now() - 3000000).toISOString() },
      ],
      sendMessage: (message) => set((state) => ({
        messages: [...state.messages, { ...message, id: generateId(), createdAt: new Date().toISOString() }],
      })),

      // Allowance
      allowances: [
        { id: 'a1', childId: 'child1', amount: 50, frequency: 'weekly', lastPaid: new Date().toISOString(), isActive: true },
      ],
      setAllowance: (allowance) => set((state) => ({
        allowances: [...state.allowances.filter(a => a.childId !== allowance.childId), {
          ...allowance,
          id: generateId(),
          lastPaid: new Date().toISOString(),
        }],
      })),

      // UI
      showSuccessPopup: false,
      successMessage: '',
      triggerSuccess: (message) => {
        set({ showSuccessPopup: true, successMessage: message });
        setTimeout(() => set({ showSuccessPopup: false }), 2500);
      },
      hideSuccess: () => set({ showSuccessPopup: false }),
    }),
    {
      name: 'avani-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        children: state.children,
        tasks: state.tasks,
        goals: state.goals,
        purchases: state.purchases,
        gameResults: state.gameResults,
        messages: state.messages,
        allowances: state.allowances,
      }),
    }
  )
);
