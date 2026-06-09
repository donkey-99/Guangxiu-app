import { ArrowLeft, MoreVertical, ChevronRight, Megaphone, CheckCircle, MessageSquare } from 'lucide-react';

export default function SystemNotifications({ onBack, onNavigate }: { onBack: () => void, onNavigate?: (path: string) => void }) {
  return (
    <div className="flex flex-col h-full bg-background-page">
      <header className="px-4 py-3 flex justify-between items-center bg-surface sticky top-0 z-10 shadow-sm relative">
        <button onClick={onBack} className="text-on-surface p-1 -ml-1 active:opacity-80">
          <ArrowLeft size={24} className="text-lychee-red" />
        </button>
        <h1 className="font-semibold text-lg text-on-surface absolute left-1/2 -translate-x-1/2">系统通知</h1>
        <button className="text-text-secondary active:opacity-80">
          <MoreVertical size={24} />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-4 space-y-4 no-scrollbar pb-6">
        <div className="text-sm text-text-secondary mb-2 pl-1">今日</div>

        {/* Card 1 */}
        <div className="bg-surface-container-lowest rounded-xl shadow-sm p-4 flex gap-4 border border-border-default">
          <div className="w-12 h-12 rounded-full bg-surface-red-light flex items-center justify-center flex-shrink-0">
            <Megaphone size={24} className="text-lychee-red" />
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-start mb-1">
              <h3 className="font-semibold text-base text-on-surface">活动提醒</h3>
              <span className="text-xs text-text-secondary">10:30</span>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              您预约的“广绣非遗工作坊”将于明天 14:00 开始。
            </p>
            <button className="mt-3 text-lychee-red text-xs font-medium flex items-center">
              查看详情 <ChevronRight size={14} className="ml-0.5" />
            </button>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-surface-container-lowest rounded-xl shadow-sm p-4 flex gap-4 border border-border-default">
          <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
            <CheckCircle size={24} className="text-needlework-green" />
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-start mb-1">
              <h3 className="font-semibold text-base text-on-surface">匹配成功</h3>
              <span className="text-xs text-text-secondary">昨天</span>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed mb-3">
              恭喜！您已成功匹配到一位志同道合的绣友。
            </p>
            <div className="bg-surface-container-low rounded-lg p-3 flex items-center justify-between border border-border-default/50">
              <div className="flex items-center gap-3">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlAaqPcAJoW-2MogaMMO43yC8tSO7Eo9ZblcYIr7IDe_qobDjaSy0fWw6pD7AEIA8yqrKHODaT5-qN3h9ItM2QIPknkZBJZKe-aq7cBnrJ9SdqIHXvfUNe_KOOlfTveW7dok9SjDZbMgOX0Gu-WMqbwRI2RyOQxopMkeORnaV9m273OudjUcazk4DfVUq3dWTd6_bqaeH1TK1M9p6bidG69TicsCNlaDRMT5VSc-_GhQcIBiZdu5X5B--h9WeX2men2lwk64JTgtMy" alt="Matched user" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h4 className="text-sm font-semibold text-on-surface line-clamp-1">绣友：清风微雨</h4>
                  <p className="text-[10px] text-text-secondary mt-0.5">擅长：散套针、平绣</p>
                </div>
              </div>
              <button 
                className="bg-lychee-red text-white text-xs px-3 py-1.5 rounded-full font-medium active:opacity-80"
                onClick={() => onNavigate?.('chat')}
              >
                发起聊天
              </button>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div 
          className="bg-surface-container-lowest rounded-xl shadow-sm p-4 flex gap-4 border border-border-default active:opacity-90 cursor-pointer transition-opacity"
          onClick={() => onNavigate?.('master-review-detail')}
        >
          <div className="w-12 h-12 rounded-full bg-surface-gold-light flex items-center justify-center flex-shrink-0">
            <MessageSquare size={24} className="text-silk-gold" />
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-start mb-1">
              <h3 className="font-semibold text-base text-on-surface">点评已送达</h3>
              <span className="text-xs text-text-secondary">周三</span>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed mb-3">
              张秋水大师 已对您的作品《牡丹亭》进行了专业点评。
            </p>
            <div className="bg-surface-container-low rounded-lg p-3 flex gap-3 border border-border-default/50">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBh1bDK8Bg82c3j4Nb7_A-QD525oK44IKABqtpuBQGhls7zNNv4xwl41IOscQH2txkv-OTov4lWikxrXqvlSG-fcXrwIlCDRau2_q3eqMQgEc1PGscCBRRpf8t_nCzSpbfqJ-p8n6MZNYKu39zYhTtnTA9mI0dpLK30VXggk2aE28oGpX2hpET_A1SNPoBwFBAWudJvjSqOqp391CwTarq1YtGE8GaIizr-dNC8X3lUMoUEU3B1GK6A0J_8QYhEnYm_MvkSyeBirayp" alt="Review" className="w-12 h-12 rounded bg-surface-dim object-cover shadow-sm flex-shrink-0" />
              <p className="text-xs italic text-text-secondary line-clamp-3">
                “针脚绵密，色彩过渡自然，但在花瓣边缘的勾勒上可再行斟酌...”
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
