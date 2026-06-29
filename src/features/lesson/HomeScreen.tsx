import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfileContext } from '@/app/contexts';
import { Mascot } from '@/components/Mascot';
import { EN_LESSONS } from '@/lib/lessons/en-lessons';
import type { LessonDefinition } from '@/types';

const CATEGORY_LABELS: Record<string, string> = {
  'home-row': '🏠 基础键位',
  'top-row': '⬆️ 上排字母',
  'bottom-row': '⬇️ 下排字母',
  'numbers': '🔢 数字练习',
  'words': '📝 单词练习',
  'sentences': '💬 短句练习',
};

export function HomeScreen() {
  const { activeProfile, logout } = useProfileContext();
  const navigate = useNavigate();

  const lessons = EN_LESSONS;

  const categories = Array.from(new Set(lessons.map((l) => l.category)));

  const [openCategory, setOpenCategory] = useState<string>(categories[0] ?? '');

  const handleLessonClick = (lesson: LessonDefinition) => {
    navigate(`/lesson/${lesson.id}`);
  };

  const getBestStars = (lessonId: string): number => {
    const result = activeProfile?.results.find((r) => r.lessonId === lessonId);
    return result?.stars ?? 0;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="flex items-center justify-between p-4 bg-white/80 shadow-sm backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <Mascot mood="idle" size={48} />
          <div>
            <div className="font-black text-purple-700 text-lg">萌宠小吃货</div>
            <div className="text-xs text-gray-500">{activeProfile?.avatar} {activeProfile?.name}</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={logout}
            className="text-gray-400 hover:text-gray-600 text-sm px-2"
            aria-label="退出当前玩家"
          >
            👋
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto p-4 flex flex-col gap-4">
        {/* App description banner */}
        <div className="rounded-2xl bg-white/80 border border-purple-100 shadow-sm px-5 py-4 text-center">
          <p className="font-black text-purple-700 text-base">🐾 萌宠小吃货</p>
          <p className="text-gray-500 text-xs mt-1">练英文键盘和简单单词。每天一点点，手指会越来越熟。</p>
        </div>
        {/* Game Mode Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate('/game')}
            className="rounded-3xl bg-gradient-to-r from-orange-400 to-pink-500 p-4 text-white font-black text-lg shadow-lg hover:scale-105 active:scale-95 transition-transform flex flex-col items-center gap-1"
          >
            <span className="text-2xl">🎮</span>
            找单词
          </button>
          <button
            onClick={() => navigate('/game/shooter')}
            className="rounded-3xl bg-gradient-to-r from-indigo-500 to-purple-600 p-4 text-white font-black text-lg shadow-lg hover:scale-105 active:scale-95 transition-transform flex flex-col items-center gap-1"
          >
            <span className="text-2xl">🔫</span>
            打字消消乐
          </button>
        </div>

        {/* Lessons by Category */}
        <div className="flex flex-col gap-3">
          {categories.map((cat) => {
            const catLessons = lessons.filter((l) => l.category === cat).sort((a, b) => a.order - b.order);
            const isOpen = openCategory === cat;
            return (
              <div key={cat} className="bg-white rounded-3xl shadow overflow-hidden">
                <button
                  className="w-full flex items-center justify-between px-5 py-4 text-left font-bold text-gray-700 hover:bg-purple-50 transition-colors"
                  onClick={() => setOpenCategory(isOpen ? '' : cat)}
                >
                  <span>{CATEGORY_LABELS[cat] ?? cat}</span>
                  <span className="text-gray-400">{isOpen ? '▲' : '▼'}</span>
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 flex flex-col gap-2">
                    {catLessons.map((lesson) => {
                      const stars = getBestStars(lesson.id);
                      return (
                        <button
                          key={lesson.id}
                          onClick={() => handleLessonClick(lesson)}
                          className="flex items-center justify-between rounded-2xl bg-purple-50 hover:bg-purple-100 px-4 py-3 text-left transition-colors w-full"
                        >
                          <div>
                            <div className="font-bold text-gray-800">{lesson.title}</div>
                            <div className="text-xs text-gray-500">{lesson.description}</div>
                          </div>
                          <div className="flex gap-0.5 text-lg ml-2 flex-shrink-0">
                            {Array.from({ length: 3 }).map((_, i) => (
                              <span key={i} className={i < stars ? 'text-yellow-400' : 'text-gray-200'}>★</span>
                            ))}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
