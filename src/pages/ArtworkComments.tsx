import { useState, FormEvent } from 'react';
import { ArrowLeft, Send, Heart, Award, ShieldAlert, Sparkles, MessageSquare } from 'lucide-react';

interface Comment {
  id: number;
  user: string;
  avatar: string;
  role?: string;
  time: string;
  content: string;
  likes: number;
  isLiked?: boolean;
  masterVerified?: boolean;
}

const COMMENTS_DATABASE: Record<string, Comment[]> = {
  '1': [
    {
      id: 101,
      user: '小荷才露尖尖角',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKhzGRPdTYSZgVNY8qd4sJ-T8K4mQy3nxKw7b5NoG-1yvwEDx-cLWfNAHJboSSpcJbFap9gqxlyHRdPCjYmrVHiIIY7lRhCcj26o37JaLfRJtWcdsimNSQsq2vpwhtj_zw5cm_gctuMR4g62OmIaLosc_ShLTWttKjy0NqU60gSV_v-D5AawkOa4sgNmDc3ru7JM71f8sIAaD7GU5C9pPcujqWwF3xgiPYNUtWUrlXVJQzEWX-MqQUZ1O3wRTjxr-1Z38g3nhDM2gH',
      role: '广绣资深琴学',
      time: '3小时前',
      content: '荔枝壳上的红色由深及浅，渐变极为纯熟，不愧是钻研点翠法多年的绣师！',
      likes: 24,
      isLiked: true
    },
    {
      id: 102,
      user: '岭南绣坊传人',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlAaqPcAJoW-2MogaMMO43yC8tSO7Eo9ZblcYIr7IDe_qobDjaSy0fWw6pD7AEIA8yqrKHODaT5-qN3h9ItM2QIPknkZBJZKe-aq7cBnrJ9SdqIHXvfUNe_KOOlfTveW7dok9SjDZbMgOX0Gu-WMqbwRI2RyOQxopMkeORnaV9m273OudjUcazk4DfVUq3dWTd6_bqaeH1TK1M9p6bidG69TicsCNlaDRMT5VSc-_GhQcIBiZdu5X5B--h9WeX2men2lwk64JTgtMy',
      role: '非遗青年先锋',
      time: '5小时前',
      content: '在现场看过这个作品，荔枝肉的白润、荔枝核的黑亮，丝线的质感把晶莹和粗糙拿捏得太到位了，完全超越了墨本的死板。',
      likes: 18
    },
    {
      id: 103,
      user: '点翠山人',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBp198dM5m1kP3XnRQkP4fUe5-P6TfGE9m5xR7C5_59b4eX225V8d5T8I297QxS8c5eM1yG6-9D3E64vTGE-e9cK3b2_D5R80W24o3t0w6K7R5h5Q0U-0w8u64A3Q4F9c2G7O8dJ4i6qG1F5e0k3y6d9B5H8K1r2p1l4n5t2y2k1d3Q6d7R4c2V3I1r2T',
      time: '昨天',
      content: '这个点翠法真的需要极佳的心静。每一丝偏角差一点点，折光率就不对了。向创作者致敬！',
      likes: 12
    },
    {
      id: 104,
      user: '海珠非遗风、陈老师',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlAaqPcAJoW-2MogaMMO43yC8tSO7Eo9ZblcYIr7IDe_qobDjaSy0fWw6pD7AEIA8yqrKHODaT5-qN3h9ItM2QIPknkZBJZKe-aq7cBnrJ9SdqIHXvfUNe_KOOlfTveW7dok9SjDZbMgOX0Gu-WMqbwRI2RyOQxopMkeORnaV9m273OudjUcazk4DfVUq3dWTd6_bqaeH1TK1M9p6bidG69TicsCNlaDRMT5VSc-_GhQcIBiZdu5X5B--h9WeX2men2lwk64JTgtMy',
      role: '高级工艺美工师',
      time: '前天',
      content: '极其丰饶饱满的画面感，荔枝仿佛刚从树上摘下，还带着露水一般鲜活！这正是岭南画派的写实神韵。',
      likes: 9,
      masterVerified: true
    }
  ],
  '2': [
    {
      id: 201,
      user: '古典爱好者甲',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlAaqPcAJoW-2MogaMMO43yC8tSO7Eo9ZblcYIr7IDe_qobDjaSy0fWw6pD7AEIA8yqrKHODaT5-qN3h9ItM2QIPknkZBJZKe-aq7cBnrJ9SdqIHXvfUNe_KOOlfTveW7dok9SjDZbMgOX0Gu-WMqbwRI2RyOQxopMkeORnaV9m273OudjUcazk4DfVUq3dWTd6_bqaeH1TK1M9p6bidG69TicsCNlaDRMT5VSc-_GhQcIBiZdu5X5B--h9WeX2men2lwk64JTgtMy',
      time: '1小时前',
      content: '金银线和蚕丝线交织得富丽堂皇！这是典型的广绣外销艺术风格，重彩重彩，极其吸客。',
      likes: 31,
      isLiked: true
    },
    {
      id: 202,
      user: '织女不织补',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKhzGRPdTYSZgVNY8qd4sJ-T8K4mQy3nxKw7b5NoG-1yvwEDx-cLWfNAHJboSSpcJbFap9gqxlyHRdPCjYmrVHiIIY7lRhCcj26o37JaLfRJtWcdsimNSQsq2vpwhtj_zw5cm_gctuMR4g62OmIaLosc_ShLTWttKjy0NqU60gSV_v-D5AawkOa4sgNmDc3ru7JM71f8sIAaD7GU5C9pPcujqWwF3xgiPYNUtWUrlXVJQzEWX-MqQUZ1O3wRTjxr-1Z38g3nhDM2gH',
      role: '手作控',
      time: '4小时前',
      content: '羽毛这块用绒针堆砌蓬松感，实在令人拍案叫绝。真的比一般平铺绣法立体不知道多少倍！',
      likes: 15
    },
    {
      id: 203,
      user: '秋林春雨',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBp198dM5m1kP3XnRQkP4fUe5-P6TfGE9m5xR7C5_59b4eX225V8d5T8I297QxS8c5eM1yG6-9D3E64vTGE-e9cK3b2_D5R80W24o3t0w6K7R5h5Q0U-0w8u64A3Q4F9c2G7O8dJ4i6qG1F5e0k3y6d9B5H8K1r2p1l4n5t2y2k1d3Q6d7R4c2V3I1r2T',
      role: '广绣收藏人',
      time: '昨天',
      content: '工艺堪称一绝，这种国礼级别的金银绒线现在很难买到真正的顶级货了，好料配好工，堪称经典。',
      likes: 21,
      masterVerified: true
    }
  ]
};

const ARTWORK_INFO: Record<string, { title: string; image: string }> = {
  '1': {
    title: '夏日荔韵',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLxXzOWdep1J7ZWrrxGD3VE-Ewdwp7uHVM29OCKshLdbCvzi4gXy6sKxLTjhs4yGKg2iUpGajQkYPjp5cLVZDVrHfee3CV4ktqWf_jA4R-huFVtWWz6MPzCzMjmC5Aq0IkGu_dMIT6LqtI9ayBFPs7UDVT9Q8FNAHwoldkt9BfRmz2YI4qhKcv652cbJ-F-Y3uJM-CYUZ1hAmFNV6AY2wDhg87stzvWR5RksGZgZ3VZwk6-6lK0cgFVPYejoU_c3fYUP9MNDCgc74s'
  },
  '2': {
    title: '金枝玉叶',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWLHEpmW767sHHi2-tLgsyCItbsV20gSFWHH36O-Ex2v5V_NuIZfmpGWgAcVkx4MVvemx6F4l3Silum4S4dk4ex6hGWdSZInaKw2fTLQa87TaaTlzEjs5mjYNllgDQZaq-h0Y2rb4_k3lb79Qno9Bu9tbpNgn3h10Zdw6yksHOv1_GGTnDlZUtQ5dWtqIXLO9RrRXSZQiz61cvt1rZxJSvoSiU_UpZiKXUSdKSTyjSfu7dQTBgSG-ueXedAMZZfXFr-IC-DVIrdPnD'
  }
};

export default function ArtworkComments({ artworkId, onBack }: { artworkId: string; onBack: () => void }) {
  const artwork = ARTWORK_INFO[artworkId] || ARTWORK_INFO['1'];
  const [comments, setComments] = useState<Comment[]>(COMMENTS_DATABASE[artworkId] || COMMENTS_DATABASE['1']);
  const [inputVal, setInputVal] = useState('');

  const handleLike = (id: number) => {
    setComments(prev =>
      prev.map(c => {
        if (c.id === id) {
          const isLikedNow = !c.isLiked;
          return {
            ...c,
            isLiked: isLikedNow,
            likes: isLikedNow ? c.likes + 1 : c.likes - 1
          };
        }
        return c;
      })
    );
  };

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const newComment: Comment = {
      id: Date.now(),
      user: '我 (广绣探索者)',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKhzGRPdTYSZgVNY8qd4sJ-T8K4mQy3nxKw7b5NoG-1yvwEDx-cLWfNAHJboSSpcJbFap9gqxlyHRdPCjYmrVHiIIY7lRhCcj26o37JaLfRJtWcdsimNSQsq2vpwhtj_zw5cm_gctuMR4g62OmIaLosc_ShLTWttKjy0NqU60gSV_v-D5AawkOa4sgNmDc3ru7JM71f8sIAaD7GU5C9pPcujqWwF3xgiPYNUtWUrlXVJQzEWX-MqQUZ1O3wRTjxr-1Z38g3nhDM2gH',
      time: '刚刚',
      content: inputVal.trim(),
      likes: 0,
      isLiked: false
    };

    setComments(prev => [newComment, ...prev]);
    setInputVal('');
  };

  return (
    <div className="flex flex-col h-full bg-[#FFFBF9]">
      {/* Header */}
      <header className="px-4 py-3 flex items-center bg-[#FFFBF9]/95 backdrop-blur sticky top-0 z-10 border-b border-border-default/50">
        <button onClick={onBack} className="p-1 -ml-1 text-on-surface active:opacity-80">
          <ArrowLeft size={24} />
        </button>
        <h1 className="font-semibold text-lg text-on-surface absolute left-1/2 -translate-x-1/2">作品评论</h1>
      </header>

      {/* Info Context Bar */}
      <div className="bg-white px-4 py-3 border-b border-border-default flex items-center gap-3">
        <div className="w-12 h-12 rounded-lg bg-surface-dim overflow-hidden flex-shrink-0 border border-border-default">
          <img src={artwork.image} className="w-full h-full object-cover" alt="Artwork thumbnail" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[14px] font-bold text-on-surface line-clamp-1">{artwork.title}</p>
          <p className="text-[11px] text-text-secondary mt-0.5">当前共有 {comments.length} 条热评交流</p>
        </div>
      </div>

      {/* Comments List */}
      <main className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-4 pb-24">
        {comments.map((comment) => (
          <div key={comment.id} className="bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.02)] border border-border-default/60 p-4 space-y-2.5">
            <div className="flex gap-3 justify-between items-start">
              <div className="flex gap-2.5">
                <div className="w-9 h-9 rounded-full overflow-hidden bg-surface-dim mt-0.5 relative">
                  <img src={comment.avatar} className="w-full h-full object-cover" alt={comment.user} />
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-[13.5px] font-bold text-on-surface">{comment.user}</span>
                    {comment.masterVerified && (
                      <span className="bg-[#FFF9E6] text-[#C49B45] text-[9px] font-bold px-1.5 py-0.5 rounded border border-[#F6E9C9] flex items-center gap-0.5">
                        <Award size={10} className="fill-[#C49B45]" /> 名师认证
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    {comment.role && (
                      <span className="text-[9.5px] text-[#D14936] font-medium bg-[#FFF5F3] px-1.5 py-0.5 rounded">
                        {comment.role}
                      </span>
                    )}
                    <span className="text-[11px] text-text-secondary">{comment.time}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => handleLike(comment.id)}
                className={`flex items-center gap-1 font-medium text-xs px-2.5 py-1.5 rounded-lg border transition-all ${
                  comment.isLiked
                    ? 'text-lychee-red bg-[#FFF5F3] border-[#FDEAE9]'
                    : 'text-text-secondary border-border-default bg-[#FAFAFA]'
                }`}
              >
                <Heart size={13} className={comment.isLiked ? 'fill-lychee-red text-lychee-red' : ''} />
                <span>{comment.likes}</span>
              </button>
            </div>
            
            <p className="text-[13.5px] text-on-surface leading-relaxed pl-1 pt-0.5 whitespace-pre-wrap">
              {comment.content}
            </p>
          </div>
        ))}
      </main>

      {/* Write Comment Box */}
      <form onSubmit={handleSend} className="bg-white border-t border-border-default px-4 pt-3 pb-safe flex items-center gap-2 mt-auto flex-shrink-0 relative z-25 shadow-[0_-8px_24px_rgba(0,0,0,0.04)]">
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="写评论（大师也有机会看见你的发言哦）..."
          className="flex-1 bg-[#FAFAFA] rounded-xl border border-border-default px-4 py-3 text-[13.5px] placeholder-text-placeholder/80 focus:outline-none focus:ring-1 focus:ring-lychee-red/60 focus:border-lychee-red"
        />
        <button
          type="submit"
          disabled={!inputVal.trim()}
          className="bg-lychee-red hover:bg-[#D14936] text-white p-3 rounded-xl active:opacity-90 transition-all shadow-sm flex items-center justify-center flex-shrink-0 disabled:bg-[#FAFAFA] disabled:text-text-placeholder disabled:border disabled:border-border-default disabled:shadow-none"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}
