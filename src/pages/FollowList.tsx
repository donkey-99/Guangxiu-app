import { useState } from 'react';
import { ArrowLeft, Search, UserCheck, UserPlus, Heart, MessageSquare, Award } from 'lucide-react';

interface FollowUser {
  id: number;
  name: string;
  avatar: string;
  tagline: string;
  isMaster?: boolean;
  masterTitle?: string;
  isFollowing: boolean; // whether I follow them
  isFollower: boolean;  // whether they follow me
}

const INITIAL_PEOPLE: FollowUser[] = [
  {
    id: 1,
    name: '张秋水大师',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlAaqPcAJoW-2MogaMMO43yC8tSO7Eo9ZblcYIr7IDe_qobDjaSy0fWw6pD7AEIA8yqrKHODaT5-qN3h9ItM2QIPknkZBJZKe-aq7cBnrJ9SdqIHXvfUNe_KOOlfTveW7dok9SjDZbMgOX0Gu-WMqbwRI2RyOQxopMkeORnaV9m273OudjUcazk4DfVUq3dWTd6_bqaeH1TK1M9p6bidG69TicsCNlaDRMT5VSc-_GhQcIBiZdu5X5B--h9WeX2men2lwk64JTgtMy',
    tagline: '国家级非物质文化遗产项目（广绣）代表性传承人',
    isMaster: true,
    masterTitle: '国家级非遗名师',
    isFollowing: true,
    isFollower: false,
  },
  {
    id: 2,
    name: '陈韵大师',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBp198dM5m1kP3XnRQkP4fUe5-P6TfGE9m5xR7C5_59b4eX225V8d5T8I297QxS8c5eM1yG6-9D3E64vTGE-e9cK3b2_D5R80W24o3t0w6K7R5h5Q0U-0w8u64A3Q4F9c2G7O8dJ4i6qG1F5e0k3y6d9B5H8K1r2p1l4n5t2y2k1d3Q6d7R4c2V3I1r2T',
    tagline: '广绣省级代表性传承人 · 执教刺绣30余年',
    isMaster: true,
    masterTitle: '省级非遗名师',
    isFollowing: true,
    isFollower: true,
  },
  {
    id: 3,
    name: '海珠非遗风、陈老师',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlAaqPcAJoW-2MogaMMO43yC8tSO7Eo9ZblcYIr7IDe_qobDjaSy0fWw6pD7AEIA8yqrKHODaT5-qN3h9ItM2QIPknkZBJZKe-aq7cBnrJ9SdqIHXvfUNe_KOOlfTveW7dok9SjDZbMgOX0Gu-WMqbwRI2RyOQxopMkeORnaV9m273OudjUcazk4DfVUq3dWTd6_bqaeH1TK1M9p6bidG69TicsCNlaDRMT5VSc-_GhQcIBiZdu5X5B--h9WeX2men2lwk64JTgtMy',
    tagline: '海珠民艺坊主理人，高级工艺普及导师',
    isFollowing: true,
    isFollower: false,
  },
  {
    id: 4,
    name: '小荷才露尖尖角',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKhzGRPdTYSZgVNY8qd4sJ-T8K4mQy3nxKw7b5NoG-1yvwEDx-cLWfNAHJboSSpcJbFap9gqxlyHRdPCjYmrVHiIIY7lRhCcj26o37JaLfRJtWcdsimNSQsq2vpwhtj_zw5cm_gctuMR4g62OmIaLosc_ShLTWttKjy0NqU60gSV_v-D5AawkOa4sgNmDc3ru7JM71f8sIAaD7GU5C9pPcujqWwF3xgiPYNUtWUrlXVJQzEWX-MqQUZ1O3wRTjxr-1Z38g3nhDM2gH',
    tagline: '广绣资深收藏者 | 古琴刺绣双修研究员',
    isFollowing: true,
    isFollower: true,
  },
  {
    id: 5,
    name: '织女不织补',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKhzGRPdTYSZgVNY8qd4sJ-T8K4mQy3nxKw7b5NoG-1yvwEDx-cLWfNAHJboSSpcJbFap9gqxlyHRdPCjYmrVHiIIY7lRhCcj26o37JaLfRJtWcdsimNSQsq2vpwhtj_zw5cm_gctuMR4g62OmIaLosc_ShLTWttKjy0NqU60gSV_v-D5AawkOa4sgNmDc3ru7JM71f8sIAaD7GU5C9pPcujqWwF3xgiPYNUtWUrlXVJQzEWX-MqQUZ1O3wRTjxr-1Z38g3nhDM2gH',
    tagline: '正在挑战100天完成一幅全手工双面绣作品',
    isFollowing: true,
    isFollower: true,
  },
  {
    id: 6,
    name: '秋林春雨',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBp198dM5m1kP3XnRQkP4fUe5-P6TfGE9m5xR7C5_59b4eX225V8d5T8I297QxS8c5eM1yG6-9D3E64vTGE-e9cK3b2_D5R80W24o3t0w6K7R5h5Q0U-0w8u64A3Q4F9c2G7O8dJ4i6qG1F5e0k3y6d9B5H8K1r2p1l4n5t2y2k1d3Q6d7R4c2V3I1r2T',
    tagline: '最爱荔枝点翠针法，绣技研习一年半',
    isFollowing: true,
    isFollower: true,
  },
  {
    id: 7,
    name: '古典爱好者甲',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlAaqPcAJoW-2MogaMMO43yC8tSO7Eo9ZblcYIr7IDe_qobDjaSy0fWw6pD7AEIA8yqrKHODaT5-qN3h9ItM2QIPknkZBJZKe-aq7cBnrJ9SdqIHXvfUNe_KOOlfTveW7dok9SjDZbMgOX0Gu-WMqbwRI2RyOQxopMkeORnaV9m273OudjUcazk4DfVUq3dWTd6_bqaeH1TK1M9p6bidG69TicsCNlaDRMT5VSc-_GhQcIBiZdu5X5B--h9WeX2men2lwk64JTgtMy',
    tagline: '传统国风饰品藏家，期待更多文创联动',
    isFollowing: false,
    isFollower: true,
  },
  {
    id: 8,
    name: '粤绣雅聚-明月',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKhzGRPdTYSZgVNY8qd4sJ-T8K4mQy3nxKw7b5NoG-1yvwEDx-cLWfNAHJboSSpcJbFap9gqxlyHRdPCjYmrVHiIIY7lRhCcj26o37JaLfRJtWcdsimNSQsq2vpwhtj_zw5cm_gctuMR4g62OmIaLosc_ShLTWttKjy0NqU60gSV_v-D5AawkOa4sgNmDc3ru7JM71f8sIAaD7GU5C9pPcujqWwF3xgiPYNUtWUrlXVJQzEWX-MqQUZ1O3wRTjxr-1Z38g3nhDM2gH',
    tagline: '坐标广州，求同城绣友线下探店喝茶面基',
    isFollowing: false,
    isFollower: true,
  }
];

export default function FollowList({ initialTab = 'following', onBack }: { initialTab?: 'following' | 'followers'; onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<'following' | 'followers'>(initialTab);
  const [people, setPeople] = useState<FollowUser[]>(INITIAL_PEOPLE);
  const [searchQuery, setSearchQuery] = useState('');

  const currentList = people.filter(person => {
    // Filter by active tab
    const matchesTab = activeTab === 'following' ? person.isFollowing : person.isFollower;
    // Filter by search query
    const matchesSearch = person.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          person.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleToggleFollow = (id: number) => {
    setPeople(prev => prev.map(p => {
      if (p.id === id) {
        return {
          ...p,
          isFollowing: !p.isFollowing
        };
      }
      return p;
    }));
  };

  return (
    <div className="flex flex-col h-full bg-[#FFFBF9]">
      {/* Header */}
      <header className="px-4 py-3 flex items-center bg-[#FFFBF9]/90 backdrop-blur sticky top-0 z-10 border-b border-border-default/50">
        <button onClick={onBack} className="p-1 -ml-1 text-on-surface active:opacity-80">
          <ArrowLeft size={24} />
        </button>
        <h1 className="font-semibold text-lg text-on-surface absolute left-1/2 -translate-x-1/2">
          {activeTab === 'following' ? '我的关注' : '我的粉丝'}
        </h1>
      </header>

      {/* Tabs */}
      <div className="flex bg-white border-b border-border-default/50">
        <button
          onClick={() => setActiveTab('following')}
          className={`flex-1 text-center py-3.5 text-[14px] font-bold border-b-2 transition-all relative ${
            activeTab === 'following'
              ? 'text-[#D14936] border-[#D14936]'
              : 'text-text-secondary border-transparent'
          }`}
        >
          关注 ({people.filter(p => p.isFollowing).length})
        </button>
        <button
          onClick={() => setActiveTab('followers')}
          className={`flex-1 text-center py-3.5 text-[14px] font-bold border-b-2 transition-all relative ${
            activeTab === 'followers'
              ? 'text-[#D14936] border-[#D14936]'
              : 'text-text-secondary border-transparent'
          }`}
        >
          粉丝 ({people.filter(p => p.isFollower).length})
        </button>
      </div>

      {/* Search Input */}
      <div className="p-3 bg-[#FFFBF9]">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-placeholder" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索昵称或擅长针法..."
            className="w-full bg-white rounded-xl border border-border-default pl-10 pr-4 py-2.5 text-xs placeholder-text-placeholder/80 focus:outline-none focus:ring-1 focus:ring-lychee-red"
          />
        </div>
      </div>

      {/* List Container */}
      <main className="flex-1 overflow-y-auto no-scrollbar px-3 space-y-2.5 pb-24">
        {currentList.length > 0 ? (
          currentList.map((person) => {
            const isMutual = person.isFollowing && person.isFollower;
            return (
              <div 
                key={person.id} 
                className="bg-white rounded-xl border border-border-default/60 p-3.5 flex items-start gap-3 shadow-[0_1px_6px_rgba(0,0,0,0.015)]"
              >
                {/* Avatar with optional gold stroke for master */}
                <div className={`w-[46px] h-[46px] rounded-full overflow-hidden flex-shrink-0 relative bg-surface-dim ${
                  person.isMaster ? 'ring-2 ring-silk-gold ring-offset-1' : 'border border-border-default'
                }`}>
                  <img src={person.avatar} className="w-full h-full object-cover" alt={person.name} />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 pr-1">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[14px] font-bold text-on-surface truncate">{person.name}</span>
                    {person.isMaster && (
                      <span className="bg-[#FFF9E6] text-[#C49B45] text-[9.5px] font-bold px-1.5 py-0.5 rounded border border-[#F6E9C9] flex items-center gap-0.5 scale-95 origin-left">
                        <Award size={10} className="fill-[#C49B45]" /> {person.masterTitle}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-text-secondary leading-snug mt-1.5 line-clamp-2">
                    {person.tagline}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col items-end gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleToggleFollow(person.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 active:scale-95 ${
                      person.isFollowing
                        ? 'border border-border-default text-text-secondary bg-[#FAFAFA]'
                        : 'bg-[#D14936] text-white shadow-sm hover:opacity-90'
                    }`}
                  >
                    {person.isFollowing 
                      ? (isMutual ? '互相关注' : '已关注') 
                      : (person.isFollower ? '回关' : '关注')
                    }
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="py-20 text-center space-y-2">
            <Heart size={36} className="text-text-placeholder/40 mx-auto" />
            <p className="text-xs text-text-secondary font-medium">没有找到相关传承好友</p>
          </div>
        )}
      </main>
    </div>
  );
}
