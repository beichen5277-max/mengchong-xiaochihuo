import { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

interface CelebrationOverlayProps {
  show: boolean;
  stars: number;
  onClose: () => void;
}

export function CelebrationOverlay({ show, stars, onClose }: CelebrationOverlayProps) {
  const firedRef = useRef(false);

  useEffect(() => {
    if (show && !firedRef.current) {
      firedRef.current = true;
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#a855f7', '#3b82f6', '#22c55e', '#f59e0b', '#ef4444'],
      });
    }
    if (!show) firedRef.current = false;
  }, [show]);

  if (!show) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="课程完成"
    >
      <div className="animate-bounce-in flex flex-col items-center gap-4 rounded-3xl bg-white px-10 py-8 shadow-2xl">
        <div className="text-6xl">🎉</div>
        <h2 className="text-3xl font-black text-gray-800">太棒了！</h2>
        <div className="flex gap-2 text-4xl">
          {Array.from({ length: 3 }).map((_, i) => (
            <span key={i} className={i < stars ? 'text-yellow-400' : 'text-gray-300'}>
              ★
            </span>
          ))}
        </div>
        <button
          onClick={onClose}
          className="mt-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 px-8 py-3 text-lg font-bold text-white shadow-lg hover:scale-105 active:scale-95 transition-transform"
        >
          继续
        </button>
      </div>
    </div>
  );
}
