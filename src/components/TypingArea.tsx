interface TypingAreaProps {
  currentStep: string;
  charIndex: number;
  lastCorrect: boolean | null;
  isMyanmar?: boolean;
}

export function TypingArea({ currentStep, charIndex, lastCorrect, isMyanmar = false }: TypingAreaProps) {
  return (
    <div
      className="flex flex-wrap justify-center gap-1 rounded-2xl bg-white p-6 shadow-inner text-3xl font-bold min-h-[80px]"
      style={{ fontFamily: isMyanmar ? "'Noto Sans Myanmar', sans-serif" : undefined }}
      aria-live="polite"
      aria-label="要输入的内容"
    >
      {currentStep.split('').map((ch, i) => {
        let colorClass = 'text-gray-300';
        if (i < charIndex) {
          colorClass = 'text-green-500';
        } else if (i === charIndex) {
          const pulse = lastCorrect === false ? 'animate-wiggle text-red-500' : 'text-gray-800 underline decoration-4 decoration-blue-400';
          colorClass = pulse;
        }
        return (
          <span key={i} className={`transition-colors duration-100 ${colorClass}`}>
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        );
      })}
    </div>
  );
}
