const AVATARS = ['🐱', '🐶', '🐸', '🦊', '🐼', '🐨', '🐯', '🦁', '🐧', '🐦', '🦋', '🌟', '✈️', '🚗', '🚢', '🚀', '🚂', '🏎️'];

interface AvatarPickerProps {
  selected: string;
  onSelect: (avatar: string) => void;
}

export function AvatarPicker({ selected, onSelect }: AvatarPickerProps) {
  return (
    <div className="grid grid-cols-6 gap-2" role="group" aria-label="选择头像">
      {AVATARS.map((emoji) => (
        <button
          key={emoji}
          onClick={() => onSelect(emoji)}
          aria-pressed={emoji === selected}
          aria-label={`头像 ${emoji}`}
          className={[
            'flex h-12 w-12 items-center justify-center rounded-2xl text-2xl transition-all',
            emoji === selected
              ? 'bg-purple-200 ring-4 ring-purple-500 scale-110'
              : 'bg-gray-100 hover:bg-purple-100 hover:scale-105',
          ].join(' ')}
        >
          {emoji}
        </button>
      ))}
    </div>
  );
}
