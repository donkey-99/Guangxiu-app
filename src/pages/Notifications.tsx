import { ChevronDown, Megaphone, Heart, MessageCircle, User } from 'lucide-react';

export default function NotificationsPage({ onNavigate }: { onNavigate?: (path: string) => void }) {
  return (
    <div className="flex flex-col h-full bg-background-page">
      {/* Header */}
      <header className="px-4 py-3 flex justify-center items-center bg-surface sticky top-0 z-10 shadow-sm">
        <h1 className="font-semibold text-lg text-on-surface">消息通知</h1>
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-4 space-y-6 no-scrollbar pb-6">
        
        {/* Top Notification Circles */}
        <section className="bg-surface-container-lowest rounded-xl shadow-sm p-5 border border-border-default">
          <div className="flex justify-around items-start">
            <div 
              className="flex flex-col items-center gap-2 cursor-pointer transition-transform active:scale-95" 
              onClick={() => onNavigate?.('system-notifications')}
            >
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-surface-gold-light flex items-center justify-center text-silk-gold">
                  <Megaphone size={24} className="fill-silk-gold text-silk-gold/20" />
                </div>
                <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-lychee-red border-2 border-white rounded-full"></div>
              </div>
              <span className="text-xs font-medium text-on-surface-variant">系统通知</span>
            </div>
            
            <div 
              className="flex flex-col items-center gap-2 cursor-pointer transition-transform active:scale-95"
              onClick={() => onNavigate?.('interactive-messages')}
            >
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-surface-red-light flex items-center justify-center text-lychee-red">
                  <Heart size={24} className="fill-lychee-red text-lychee-red/20" />
                </div>
                <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-lychee-red border-2 border-white rounded-full"></div>
              </div>
              <span className="text-xs font-medium text-on-surface-variant">互动消息</span>
            </div>
            
            <div 
              className="flex flex-col items-center gap-2 cursor-pointer transition-transform active:scale-95"
              onClick={() => onNavigate?.('comments-messages')}
            >
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-needlework-green">
                  <MessageCircle size={24} className="fill-needlework-green text-needlework-green/20" />
                </div>
                <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-lychee-red border-2 border-white rounded-full"></div>
              </div>
              <span className="text-xs font-medium text-on-surface-variant">评论和@</span>
            </div>
          </div>
        </section>

        {/* Master Review */}
        <section>
          <h2 className="text-base font-semibold text-on-surface mb-3">大师点评</h2>
          <div 
            className="bg-surface-container-lowest rounded-xl shadow-sm p-4 flex flex-col gap-3 relative overflow-hidden border border-silk-gold/30 cursor-pointer active:opacity-90 transition-opacity"
            onClick={() => onNavigate?.('master-review-detail')}
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-surface-gold-light rounded-full -mr-8 -mt-8 opacity-50 pointer-events-none"></div>
            
            <div className="flex items-center justify-between relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-silk-gold/50 flex-shrink-0">
                  <img alt="大师头像" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlAaqPcAJoW-2MogaMMO43yC8tSO7Eo9ZblcYIr7IDe_qobDjaSy0fWw6pD7AEIA8yqrKHODaT5-qN3h9ItM2QIPknkZBJZKe-aq7cBnrJ9SdqIHXvfUNe_KOOlfTveW7dok9SjDZbMgOX0Gu-WMqbwRI2RyOQxopMkeORnaV9m273OudjUcazk4DfVUq3dWTd6_bqaeH1TK1M9p6bidG69TicsCNlaDRMT5VSc-_GhQcIBiZdu5X5B--h9WeX2men2lwk64JTgtMy" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-on-surface flex items-center gap-2">
                    张秋水 <span className="text-[10px] text-text-secondary font-normal bg-surface-container px-1.5 py-0.5 rounded">非遗传承人</span>
                  </p>
                  <p className="text-xs text-text-secondary mt-0.5">《牡丹亭》局部练习</p>
                </div>
              </div>
              <button className="flex items-center gap-0.5 text-lychee-red text-xs">
                <span>查看详情</span>
                <ChevronDown size={14} />
              </button>
            </div>
          </div>
          
          <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden border border-border-default mt-3">
            <div className="divide-y divide-border-default">
              <div 
                className="p-4 flex items-start gap-3 active:bg-surface-container transition-colors cursor-pointer"
                onClick={() => onNavigate?.('chat-master')}
              >
                <div className="flex-1 pr-1">
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="text-sm font-semibold text-on-surface">张秋水（大师）</h3>
                    <span className="text-xs text-text-secondary">09:30</span>
                  </div>
                  <p className="text-sm text-text-secondary line-clamp-1">期待看到你的作品突破...</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Matching Chats */}
        <section>
          <h2 className="text-base font-semibold text-on-surface mb-3">匹配聊天</h2>
          <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden border border-border-default">
            <div className="divide-y divide-border-default">
              
              <div 
                className="p-4 flex items-start gap-3 active:bg-surface-container transition-colors cursor-pointer"
                onClick={() => onNavigate?.('chat')}
              >
                <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                  <img alt="Avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlAaqPcAJoW-2MogaMMO43yC8tSO7Eo9ZblcYIr7IDe_qobDjaSy0fWw6pD7AEIA8yqrKHODaT5-qN3h9ItM2QIPknkZBJZKe-aq7cBnrJ9SdqIHXvfUNe_KOOlfTveW7dok9SjDZbMgOX0Gu-WMqbwRI2RyOQxopMkeORnaV9m273OudjUcazk4DfVUq3dWTd6_bqaeH1TK1M9p6bidG69TicsCNlaDRMT5VSc-_GhQcIBiZdu5X5B--h9WeX2men2lwk64JTgtMy" />
                </div>
                <div className="flex-1 pr-1">
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="text-sm font-semibold text-on-surface">张三</h3>
                    <span className="text-xs text-text-secondary">10:45</span>
                  </div>
                  <p className="text-sm text-text-secondary line-clamp-1">很高兴认识你！</p>
                </div>
              </div>

              <div className="p-4 flex items-start gap-3 active:bg-surface-container transition-colors cursor-pointer">
                <div className="w-10 h-10 rounded-full flex-shrink-0 bg-surface-container flex items-center justify-center">
                  <User className="text-text-placeholder" size={20} />
                </div>
                <div className="flex-1 pr-1">
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="text-sm font-semibold text-on-surface">李华</h3>
                    <span className="text-xs text-text-secondary">昨天</span>
                  </div>
                  <p className="text-sm text-text-secondary line-clamp-1">关于那个绣法，我觉得可以加一些深色线来过渡...</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        <div className="text-center pt-2 pb-6">
          <span className="text-xs text-text-placeholder">没有更多消息了</span>
        </div>

      </main>
    </div>
  );
}
