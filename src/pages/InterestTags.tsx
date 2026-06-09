import { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';

interface TagCategory {
  title: string;
  tags: string[];
}

export default function InterestTags({ onBack }: { onBack: () => void }) {
  const [selectedTags, setSelectedTags] = useState<string[]>([
    '滚针', '绒针', '岭南佳果', '广绣', '传承故事'
  ]);

  const categories: TagCategory[] = [
    {
      title: '核心针法技法',
      tags: ['平针', '绒针', '滚针', '乱针', '锁针', '沙针', '叠针', '洒线']
    },
    {
      title: '创作题材偏好',
      tags: ['花鸟虫鱼', '岭南佳果', '山水风光', '古代人物', '瑞兽呈祥', '诗词意境']
    },
    {
      title: '流派与地域',
      tags: ['广绣', '苏绣', '湘绣', '蜀绣', '京绣', '鲁绣', '潮绣']
    },
    {
      title: '研究与探索',
      tags: ['断代史研究', '纹样演变', '数字化保护', '传承故事', '非遗文创']
    }
  ];

  const handleToggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(prev => prev.filter(t => t !== tag));
    } else {
      setSelectedTags(prev => [...prev, tag]);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#FFFBF9]">
      {/* Header */}
      <header className="px-4 py-3 flex items-center bg-[#FFFBF9]/90 backdrop-blur sticky top-0 z-10 border-b border-border-default/50">
        <button onClick={onBack} className="p-1 -ml-1 text-on-surface active:opacity-80">
          <ArrowLeft size={24} />
        </button>
        <h1 className="font-semibold text-lg text-on-surface absolute left-1/2 -translate-x-1/2">兴趣标签</h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-6 pb-24">
        <div className="bg-[#FFF8F0] rounded-xl p-4 border border-[#FBEAD4]">
          <p className="text-xs text-text-secondary leading-relaxed">
            选择你感兴趣的非遗广绣标签，我们将为你量身推荐最有趣的数字展览、非遗大师以及精品手工坊体验。
          </p>
        </div>

        <div className="space-y-6">
          {categories.map((category) => (
            <div key={category.title} className="bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.02)] border border-border-default/60 p-4">
              <h3 className="text-sm font-bold text-on-surface mb-3 flex items-center gap-2">
                <span className="w-1 h-3.5 bg-lychee-red rounded-sm"></span>
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {category.tags.map((tag) => {
                  const isSelected = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      onClick={() => handleToggleTag(tag)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 flex items-center gap-1 border ${
                        isSelected
                          ? 'bg-[#D14936] text-white border-[#D14936] shadow-sm'
                          : 'bg-[#FAFAFA] text-on-surface-variant border-border-default/80 hover:bg-surface-container'
                      }`}
                    >
                      {isSelected && <Check size={12} className="stroke-[3]" />}
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Action Bar */}
      <div className="bg-white border-t border-border-default px-4 pt-3.5 pb-safe shadow-[0_-8px_24px_rgba(0,0,0,0.04)] flex items-center justify-between mt-auto flex-shrink-0 relative z-20">
        <span className="text-xs text-text-secondary">已选择 {selectedTags.length} 个标签</span>
        <button
          onClick={onBack}
          className="bg-[#D14936] text-white px-6 py-2.5 rounded-xl text-sm font-medium active:opacity-90 shadow-sm"
        >
          保存设置
        </button>
      </div>
    </div>
  );
}
