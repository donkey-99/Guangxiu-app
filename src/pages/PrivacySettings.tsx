import { useState, ReactNode } from 'react';
import { ArrowLeft, Shield, Eye, Bell, Heart } from 'lucide-react';

interface PrivacyOption {
  id: string;
  title: string;
  desc: string;
  checked: boolean;
  icon: ReactNode;
}

export default function PrivacySettings({ onBack }: { onBack: () => void }) {
  const [options, setOptions] = useState<PrivacyOption[]>([
    {
      id: 'show-portfolio',
      title: '公开我的针织作品集',
      desc: '开启后，其他用户可以在“发现”与非遗画苑浏览你上传的广绣手作。',
      checked: true,
      icon: <Eye size={18} className="text-[#C49B45]" />
    },
    {
      id: 'show-reviews',
      title: '允许同行及大师点评公开展示',
      desc: '允许其他刺绣爱好者在学习讨论区中查看大师对你作品的精要点评。',
      checked: true,
      icon: <Shield size={18} className="text-[#C49B45]" />
    },
    {
      id: 'personalized-recs',
      title: '个性化非遗活动/工坊推荐',
      desc: '向你推送基于你所选针法兴趣标签以及历史参会情况精选的广绣资讯。',
      checked: true,
      icon: <Heart size={18} className="text-[#D14936]" />
    },
    {
      id: 'allow-search',
      title: '支持以名称快捷检索到我',
      desc: '允许其他非遗传承人或广绣好友通过你的笔名或注册ID添加关注。',
      checked: false,
      icon: <Shield size={18} className="text-text-secondary" />
    },
    {
      id: 'push-notifications',
      title: '新点评与活动预约通知推送',
      desc: '当大师向你反馈细节修改意见或有新的参会名额时在系统内立即提醒。',
      checked: true,
      icon: <Bell size={18} className="text-[#D14936]" />
    }
  ]);

  const handleToggle = (id: string) => {
    setOptions(prev => prev.map(opt => opt.id === id ? { ...opt, checked: !opt.checked } : opt));
  };

  return (
    <div className="flex flex-col h-full bg-[#FFFBF9]">
      {/* Header */}
      <header className="px-4 py-3 flex items-center bg-[#FFFBF9]/90 backdrop-blur sticky top-0 z-10 border-b border-border-default/50">
        <button onClick={onBack} className="p-1 -ml-1 text-on-surface active:opacity-80">
          <ArrowLeft size={24} />
        </button>
        <h1 className="font-semibold text-lg text-on-surface absolute left-1/2 -translate-x-1/2">隐私设置</h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4">
        <div className="bg-[#FFF8F0] rounded-xl p-4 border border-[#FBEAD4] mb-2">
          <p className="text-xs text-text-secondary leading-relaxed">
            我们高度重视你的创作隐私安全。你可以控制个性化推荐以及你的手工作品在数字非遗圈中的展示范围。
          </p>
        </div>

        {/* Dynamic toggle list */}
        <div className="bg-white rounded-xl shadow-[0_2px_12px_rgba(0,0,0,0.02)] border border-border-default/60 divide-y divide-border-default/40 overflow-hidden">
          {options.map((opt) => (
            <div key={opt.id} className="p-4 flex items-start gap-3.5 hover:bg-[#FAF8F6] transition-colors">
              <div className="mt-1 p-1.5 bg-[#FFFBF9] rounded-lg border border-[#F8EFE7]">
                {opt.icon}
              </div>
              <div className="flex-1 min-w-0 pr-2">
                <p className="text-sm font-semibold text-on-surface leading-snug">{opt.title}</p>
                <p className="text-[11px] text-text-secondary mt-1 leading-normal">{opt.desc}</p>
              </div>
              <button
                onClick={() => handleToggle(opt.id)}
                className={`w-11 h-6 flex-shrink-0 rounded-full transition-colors relative focus:outline-none mt-1 ${
                  opt.checked ? 'bg-[#D14936]' : 'bg-text-placeholder/40'
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 bg-white w-5 h-5 rounded-full shadow-sm transition-transform duration-200 ${
                    opt.checked ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>

        {/* Extra notice text */}
        <p className="text-[10px] text-text-secondary/70 text-center px-4 leading-normal">
          更改将在全平台立刻生效。若对隐私条例有疑问，可点击“帮助与客服”详阅隐私政策。
        </p>
      </main>
    </div>
  );
}
