import { useMemo, useRef, useState, useEffect } from 'react';
import type { KeyboardLayout } from '@/types';

const FINGER_COLORS: Record<string, string> = {
  'left-pinky':   'bg-purple-300',
  'left-ring':    'bg-blue-300',
  'left-middle':  'bg-green-300',
  'left-index':   'bg-yellow-300',
  'right-index':  'bg-orange-300',
  'right-middle': 'bg-green-300',
  'right-ring':   'bg-blue-300',
  'right-pinky':  'bg-purple-300',
  'thumb':        'bg-gray-200',
};

interface KeyboardDisplayProps {
  layout: KeyboardLayout;
  highlightCode: string | null;
  useMyanmar?: boolean;
}

const KEY_W = 48; // px per unit width
const KEY_H = 48;
const KEY_GAP = 4;

export function KeyboardDisplay({ layout, highlightCode, useMyanmar = false }: KeyboardDisplayProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const keyboardRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [scaledHeight, setScaledHeight] = useState<number | undefined>(undefined);

  // Scale keyboard to always fit container width without horizontal scroll
  useEffect(() => {
    const container = containerRef.current;
    const keyboard = keyboardRef.current;
    if (!container || !keyboard) return;

    const update = () => {
      const availableWidth = container.clientWidth;
      const naturalWidth = keyboard.scrollWidth;
      const naturalHeight = keyboard.scrollHeight;
      if (naturalWidth === 0) return;
      const newScale = Math.min(1, availableWidth / naturalWidth);
      setScale(newScale);
      setScaledHeight(naturalHeight * newScale);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(container);
    return () => ro.disconnect();
  }, [layout]);

  const rows = useMemo(() => {
    const map = new Map<number, typeof layout.keys>();
    for (const key of layout.keys) {
      if (!map.has(key.row)) map.set(key.row, []);
      map.get(key.row)!.push(key);
    }
    return Array.from(map.entries()).sort(([a], [b]) => a - b);
  }, [layout]);

  return (
    <div
      ref={containerRef}
      className="select-none w-full overflow-hidden"
      role="img"
      aria-label={`${layout.name} 键盘`}
      style={{ height: scaledHeight }}
    >
      <div
        ref={keyboardRef}
        className="inline-block min-w-max origin-top-left"
        style={{ transform: `scale(${scale})` }}
      >
        {rows.map(([rowIdx, keys]) => (
          <div key={rowIdx} className="flex" style={{ gap: KEY_GAP }}>
            {keys.map((key) => {
              const isHighlighted = key.code === highlightCode;
              const width = (key.width ?? 1) * KEY_W + ((key.width ?? 1) - 1) * KEY_GAP;
              const fingerColor = FINGER_COLORS[key.finger] ?? 'bg-gray-200';
              const baseLabel = useMyanmar && key.myanmarLabel ? key.myanmarLabel : key.label;

              return (
                <div
                  key={key.code}
                  aria-label={`${key.label} 键`}
                  className={[
                    'flex items-center justify-center rounded-lg border-2 text-sm font-bold transition-all duration-150 flex-shrink-0',
                    key.isSpecial
                      ? 'bg-gray-200 border-gray-400 text-gray-600 text-xs'
                      : `${fingerColor} border-gray-400 text-gray-800`,
                    isHighlighted
                      ? 'border-red-500 ring-4 ring-red-400 scale-110 shadow-lg z-10'
                      : 'border-gray-400',
                  ].join(' ')}
                  style={{
                    width,
                    height: KEY_H,
                    marginBottom: KEY_GAP,
                    fontFamily: useMyanmar ? "'Noto Sans Myanmar', sans-serif" : undefined,
                  }}
                >
                  {baseLabel}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
