import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store';

export function AnimatedSuccessPopup() {
  const { showSuccessPopup, successMessage, hideSuccess } = useAppStore();

  return (
    <AnimatePresence>
      {showSuccessPopup && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: -50 }}
          className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
        >
          <div className="bg-gradient-to-br from-amber-500 to-yellow-400 text-black px-8 py-6 rounded-3xl shadow-2xl">
            <motion.div
              initial={{ rotate: 0 }}
              animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
              transition={{ duration: 0.5 }}
              className="text-6xl text-center mb-3"
            >
              🎉
            </motion.div>
            <p className="font-fredoka text-2xl text-center font-bold">{successMessage}</p>
            <motion.div
              className="flex justify-center gap-2 mt-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {['✨', '🪙', '⭐', '🪙', '✨'].map((emoji, i) => (
                <motion.span
                  key={i}
                  initial={{ y: 0 }}
                  animate={{ y: [-10, 0, -10] }}
                  transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.1 }}
                  className="text-2xl"
                >
                  {emoji}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
