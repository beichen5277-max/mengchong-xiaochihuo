interface ScoreDisplayProps {
  wpm: number;
  accuracy: number;
}

export function ScoreDisplay({ wpm, accuracy }: ScoreDisplayProps) {
  return (
    <div className="flex gap-6 rounded-2xl bg-white px-6 py-3 shadow">
      <div className="text-center">
        <div className="text-2xl font-black text-blue-600">{wpm}</div>
        <div className="text-xs font-semibold text-gray-500">速度</div>
      </div>
      <div className="w-px bg-gray-200" />
      <div className="text-center">
        <div className="text-2xl font-black text-purple-600">{accuracy}%</div>
        <div className="text-xs font-semibold text-gray-500">准确率</div>
      </div>
    </div>
  );
}
