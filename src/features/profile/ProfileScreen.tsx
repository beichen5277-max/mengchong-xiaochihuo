import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AvatarPicker } from '@/components/AvatarPicker';
import { Mascot } from '@/components/Mascot';
import { useProfileContext } from '@/app/contexts';

export function ProfileScreen() {
  const { profiles, createProfile, selectProfile, deleteProfile } = useProfileContext();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState('🐱');
  const [isCreating, setIsCreating] = useState(profiles.length === 0);

  const handleCreate = () => {
    if (!name.trim()) return;
    const profile = createProfile(name.trim(), avatar);
    selectProfile(profile.id);
    navigate('/home');
  };

  const handleSelect = (id: string) => {
    selectProfile(id);
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-50 to-pink-100 flex flex-col items-center justify-center gap-8 p-6">
      <div className="flex flex-col items-center gap-2">
        <Mascot mood="idle" size={100} />
        <h1 className="text-4xl font-black text-purple-700">萌宠小吃货</h1>
        <p className="text-gray-600 text-lg font-semibold">给小朋友玩的键盘练习</p>
        <p className="text-gray-500 text-sm text-center max-w-md mt-1 leading-relaxed">
          用有趣的课程和小游戏练习英文键盘和简单单词。<br />
          基于 <span className="font-semibold text-purple-500">Typing Zoo</span> 开源项目改造。
        </p>
      </div>

      {!isCreating && profiles.length > 0 ? (
        <div className="w-full max-w-sm bg-white rounded-3xl shadow-xl p-6 flex flex-col gap-4">
          <h2 className="text-xl font-bold text-gray-700 text-center">今天谁来练习？</h2>
          <div className="flex flex-col gap-3">
            {profiles.map((p) => (
              <div key={p.id} className="flex items-center gap-3">
                <button
                  onClick={() => handleSelect(p.id)}
                  className="flex-1 flex items-center gap-3 rounded-2xl bg-purple-50 hover:bg-purple-100 p-3 text-left transition-colors"
                >
                  <span className="text-3xl">{p.avatar}</span>
                  <span className="font-bold text-gray-800">{p.name}</span>
                </button>
                <button
                  onClick={() => deleteProfile(p.id)}
                  className="text-gray-400 hover:text-red-400 px-2 py-1 rounded-lg transition-colors"
                  aria-label={`删除 ${p.name}`}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={() => setIsCreating(true)}
            className="mt-2 rounded-full border-2 border-purple-400 text-purple-600 font-bold py-2 hover:bg-purple-50 transition-colors"
          >
            + 新建小玩家
          </button>
        </div>
      ) : (
        <div className="w-full max-w-sm bg-white rounded-3xl shadow-xl p-6 flex flex-col gap-5">
          <h2 className="text-xl font-bold text-gray-700 text-center">创建小玩家</h2>

          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1" htmlFor="player-name">
              名字
            </label>
            <input
              id="player-name"
              type="text"
              maxLength={20}
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
              placeholder="输入你的名字..."
              className="w-full rounded-xl border-2 border-purple-200 px-4 py-2 text-lg focus:border-purple-500 focus:outline-none"
            />
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-600 mb-2">选择一个头像</p>
            <AvatarPicker selected={avatar} onSelect={setAvatar} />
          </div>

          <button
            onClick={handleCreate}
            disabled={!name.trim()}
            className="rounded-full bg-gradient-to-r from-blue-500 to-purple-500 py-3 text-lg font-bold text-white shadow hover:scale-105 active:scale-95 transition-transform disabled:opacity-50"
          >
            开始练习！{avatar}
          </button>

          {profiles.length > 0 && (
            <button
              onClick={() => setIsCreating(false)}
              className="text-sm text-gray-400 hover:text-gray-600 text-center"
            >
              ← 返回
            </button>
          )}
        </div>
      )}
    </div>
  );
}
