import { ArrowLeft, MoreVertical, BadgeCheck } from 'lucide-react';
import { MOCK_DATA } from '../data';

export default function CommentsMessages({ onBack, onNavigate }: { onBack: () => void, onNavigate?: (path: string) => void }) {
  return (
    <div className="flex flex-col h-full bg-background-page">
      <header className="px-4 py-3 flex justify-between items-center bg-surface sticky top-0 z-10 shadow-sm relative border-b border-border-default/50">
        <button onClick={onBack} className="text-on-surface p-1 -ml-1 active:opacity-80">
          <ArrowLeft size={24} className="text-lychee-red" />
        </button>
        <h1 className="font-semibold text-lg text-on-surface absolute left-1/2 -translate-x-1/2">评论和@</h1>
        <button className="text-text-secondary active:opacity-80">
          <MoreVertical size={24} />
        </button>
      </header>

      <div className="px-4 py-3 pb-0 flex gap-2 overflow-x-auto no-scrollbar">
        <button className="bg-lychee-red text-white text-sm px-4 py-1.5 rounded-full whitespace-nowrap active:opacity-80">全部消息</button>
        <button className="bg-white border border-border-default text-text-secondary text-sm px-4 py-1.5 rounded-full whitespace-nowrap active:opacity-80">评论</button>
        <button className="bg-white border border-border-default text-text-secondary text-sm px-4 py-1.5 rounded-full whitespace-nowrap active:opacity-80">提到我 (@)</button>
      </div>

      <main className="flex-1 overflow-y-auto px-4 py-4 space-y-4 no-scrollbar pb-6">
        
        {/* Card 1 */}
        <div className="bg-surface-container-lowest rounded-xl shadow-sm p-4 flex gap-3 border border-border-default">
          <div className="w-10 h-10 rounded-full flex-shrink-0 overflow-hidden">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlAaqPcAJoW-2MogaMMO43yC8tSO7Eo9ZblcYIr7IDe_qobDjaSy0fWw6pD7AEIA8yqrKHODaT5-qN3h9ItM2QIPknkZBJZKe-aq7cBnrJ9SdqIHXvfUNe_KOOlfTveW7dok9SjDZbMgOX0Gu-WMqbwRI2RyOQxopMkeORnaV9m273OudjUcazk4DfVUq3dWTd6_bqaeH1TK1M9p6bidG69TicsCNlaDRMT5VSc-_GhQcIBiZdu5X5B--h9WeX2men2lwk64JTgtMy" className="w-full h-full object-cover" alt="Avatar"/>
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-baseline mb-1">
              <h3 className="font-semibold text-[15px] text-on-surface">陈建国</h3>
              <span className="text-xs text-text-secondary">09:15</span>
            </div>
            <p className="text-[15px] text-on-surface leading-normal mb-3">
              回复了你：这组针法的色彩过渡非常自然，向你学习！
            </p>
            <div className="bg-surface-container-low border-l-2 border-silk-gold p-2 text-sm text-text-secondary pr-4 line-clamp-1 rounded-r">
              原贴：我的首件广绣作品《荔枝红了》
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-surface-container-lowest rounded-xl shadow-sm p-4 flex gap-3 border border-border-default">
          <div className="relative flex-shrink-0">
            <div className="w-10 h-10 rounded-full bg-surface-gold-light p-2 border border-border-default/50">
              <div className="w-full h-full rounded-full bg-silk-gold flex items-center justify-center text-white text-[10px] opacity-70">艺</div>
            </div>
            <BadgeCheck size={14} className="absolute -bottom-1 -right-1 text-silk-gold fill-white" />
          </div>
          <div className="flex-1 overflow-hidden">
            <div className="flex justify-between items-baseline mb-1">
              <h3 className="font-semibold text-[15px] text-lychee-red">艺术中心小管家</h3>
              <span className="text-xs text-text-secondary">昨天</span>
            </div>
            <p className="text-[15px] text-on-surface leading-normal mb-3">
              <span className="text-silk-gold">@了你：</span>快来参加本周的广绣数字艺术展分享会吧。
            </p>
            <div className="relative rounded overflow-hidden h-20 shadow-sm border border-border-default">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAs8mhC1cn18bFcFHRAvFAWx_2ShFzOt0GmaB1Avk7xv-j2kPZyLbx5nx3ymu1GoM7sNNdKZRzN2arORC21fH1aaFv52ISPlLlwRjWJ_n5_8WfBesp6zfimolmwAiq5u9bYdwqnQ0hHMivqnhqO4EW8gHIgC3QBju_6k2GarA3rU3sSphJbzegQGSM7QD7LI8ebWL44AHRMuEqZGepLpxyNJ4NjQbav4UrSx5Uj5jnWri9EcW5bTR216TqIa2k7nSy-UPPgHOkTdzxs" alt="Event banner" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 p-2 flex items-end">
                <span className="text-white text-xs z-10">活动：广绣数字艺术展</span>
              </div>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-surface-container-lowest rounded-xl shadow-sm p-4 flex gap-4 border border-border-default items-center">
          <div className="w-10 h-10 rounded-full flex-shrink-0 overflow-hidden cursor-pointer active:opacity-80 transition-opacity" onClick={() => onNavigate?.('chat')}>
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlAaqPcAJoW-2MogaMMO43yC8tSO7Eo9ZblcYIr7IDe_qobDjaSy0fWw6pD7AEIA8yqrKHODaT5-qN3h9ItM2QIPknkZBJZKe-aq7cBnrJ9SdqIHXvfUNe_KOOlfTveW7dok9SjDZbMgOX0Gu-WMqbwRI2RyOQxopMkeORnaV9m273OudjUcazk4DfVUq3dWTd6_bqaeH1TK1M9p6bidG69TicsCNlaDRMT5VSc-_GhQcIBiZdu5X5B--h9WeX2men2lwk64JTgtMy" className="w-full h-full object-cover" alt="Avatar"/>
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-baseline mb-1">
              <h3 className="font-semibold text-[15px] text-on-surface cursor-pointer active:text-lychee-red transition-colors" onClick={() => onNavigate?.('chat')}>张三</h3>
              <span className="text-xs text-text-secondary">周二</span>
            </div>
            <p className="text-[15px] text-on-surface leading-normal">
              评论了你的作品：构图很饱满。
            </p>
          </div>
          <img src={MOCK_DATA.user.avatar} alt="Work" className="w-12 h-12 rounded overflow-hidden object-cover shadow-sm flex-shrink-0" />
        </div>

      </main>
    </div>
  );
}
