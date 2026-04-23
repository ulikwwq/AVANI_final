import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AnimatedSuccessPopup } from "@/components/AnimatedSuccessPopup";
import { useAppStore } from "@/store";

// Pages
import Landing from "./pages/Landing";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import ParentOnboarding from "./pages/onboarding/ParentOnboarding";
import ChildOnboarding from "./pages/onboarding/ChildOnboarding";
import ParentDashboard from "./pages/parent/ParentDashboard";
import ChildDashboard from "./pages/child/ChildDashboard";
import Tasks from "./pages/Tasks";
import Wallet from "./pages/Wallet";
import Shop from "./pages/Shop";
import Games from "./pages/Games";
import CatchGame from "./pages/games/CatchGame";
import DrawGame from "./pages/games/DrawGame";
import PuzzleGame from "./pages/games/PuzzleGame";
import BudgetGame from "./pages/games/BudgetGame";
import Chat from "./pages/Chat";
import AIChat from "./pages/AIChat";
import Profile from "./pages/Profile";
import Help from "./pages/Help";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAppStore((s) => s.isAuthenticated);
  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }
  return <>{children}</>;
}

function AppRoutes() {
  const { isAuthenticated, user } = useAppStore();

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={isAuthenticated ? <Navigate to={user?.role === 'parent' ? '/parent/dashboard' : '/child/dashboard'} /> : <Landing />} />
      <Route path="/auth/login" element={<Login />} />
      <Route path="/auth/signup" element={<Signup />} />
      
      {/* Onboarding */}
      <Route path="/onboarding/parent" element={<ProtectedRoute><ParentOnboarding /></ProtectedRoute>} />
      <Route path="/onboarding/child" element={<ProtectedRoute><ChildOnboarding /></ProtectedRoute>} />
      
      {/* Parent routes */}
      <Route path="/parent/dashboard" element={<ProtectedRoute><ParentDashboard /></ProtectedRoute>} />
      <Route path="/parent/child/:id" element={<ProtectedRoute><ParentDashboard /></ProtectedRoute>} />
      
      {/* Child routes */}
      <Route path="/child/dashboard" element={<ProtectedRoute><ChildDashboard /></ProtectedRoute>} />
      
      {/* Shared routes */}
      <Route path="/tasks" element={<ProtectedRoute><Tasks /></ProtectedRoute>} />
      <Route path="/tasks/new" element={<ProtectedRoute><Tasks /></ProtectedRoute>} />
      <Route path="/wallet" element={<ProtectedRoute><Wallet /></ProtectedRoute>} />
      <Route path="/shop" element={<ProtectedRoute><Shop /></ProtectedRoute>} />
      <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
      <Route path="/ai-chat" element={<ProtectedRoute><AIChat /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/help" element={<Help />} />
      
      {/* Games */}
      <Route path="/games" element={<ProtectedRoute><Games /></ProtectedRoute>} />
      <Route path="/games/catch" element={<ProtectedRoute><CatchGame /></ProtectedRoute>} />
      <Route path="/games/draw" element={<ProtectedRoute><DrawGame /></ProtectedRoute>} />
      <Route path="/games/puzzle" element={<ProtectedRoute><PuzzleGame /></ProtectedRoute>} />
      <Route path="/games/budget" element={<ProtectedRoute><BudgetGame /></ProtectedRoute>} />
      
      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AnimatedSuccessPopup />
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
