import { ArrowLeft, Star, ThumbsUp, MessageSquare, Share2 } from 'lucide-react';

export default function MasterReviewDetail({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-col h-full bg-surface-container-low">
      <header className="px-4 py-3 flex justify-between items-center bg-surface sticky top-0 z-10 shadow-sm border-b border-border-default/50">
        <button onClick={onBack} className="p-1 -ml-1 active:opacity-80">
          <ArrowLeft size={24} className="text-on-surface" />
        </button>
        <h1 className="font-semibold text-lg text-on-surface absolute left-1/2 -translate-x-1/2">点评详情</h1>
        <button className="active:opacity-80 text-text-secondary">
          <Share2 size={24} />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar pb-6">
        {/* Work Showcase */}
        <section className="bg-surface p-4 border-b border-border-default relative">
          <div className="rounded-xl overflow-hidden shadow-sm relative h-64 bg-surface-dim">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBh1bDK8Bg82c3j4Nb7_A-QD525oK44IKABqtpuBQGhls7zNNv4xwl41IOscQH2txkv-OTov4lWikxrXqvlSG-fcXrwIlCDRau2_q3eqMQgEc1PGscCBRRpf8t_nCzSpbfqJ-p8n6MZNYKu39zYhTtnTA9mI0dpLK30VXggk2aE28oGpX2hpET_A1SNPoBwFBAWudJvjSqOqp391CwTarq1YtGE8GaIizr-dNC8X3lUMoUEU3B1GK6A0J_8QYhEnYm_MvkSyeBirayp" alt="My Work" className="w-full h-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 flex justify-between items-end">
               <h2 className="text-white font-semibold text-lg drop-shadow-md">《牡丹亭》局部练习</h2>
               <span className="text-white/90 text-xs drop-shadow-md">2023.10.15</span>
            </div>
          </div>
        </section>

        {/* Master Details */}
        <section className="bg-surface mt-2 p-4 shadow-sm border-y border-border-default">
           <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border-default/50">
             <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlAaqPcAJoW-2MogaMMO43yC8tSO7Eo9ZblcYIr7IDe_qobDjaSy0fWw6pD7AEIA8yqrKHODaT5-qN3h9ItM2QIPknkZBJZKe-aq7cBnrJ9SdqIHXvfUNe_KOOlfTveW7dok9SjDZbMgOX0Gu-WMqbwRI2RyOQxopMkeORnaV9m273OudjUcazk4DfVUq3dWTd6_bqaeH1TK1M9p6bidG69TicsCNlaDRMT5VSc-_GhQcIBiZdu5X5B--h9WeX2men2lwk64JTgtMy" alt="Master" className="w-12 h-12 rounded-full object-cover border border-border-default" />
             <div className="flex-1">
               <div className="flex items-center justify-between">
                 <h3 className="font-semibold text-base text-on-surface">张秋水大师</h3>
                 <div className="flex text-silk-gold">
                   <Star size={14} className="fill-silk-gold" />
                   <Star size={14} className="fill-silk-gold" />
                   <Star size={14} className="fill-silk-gold" />
                   <Star size={14} className="fill-silk-gold" />
                   <Star size={14} className="fill-silk-gold" />
                 </div>
               </div>
               <p className="text-[10px] text-silk-gold bg-surface-gold-light px-1.5 py-0.5 rounded inline-block mt-0.5 border border-silk-gold/20">
                 国家级非遗传承人
               </p>
             </div>
           </div>

           {/* Review Content */}
           <div className="space-y-4">
             <div>
               <h4 className="flex items-center gap-2 text-sm font-semibold text-on-surface mb-2">
                 <span className="w-1.5 h-4 bg-lychee-red rounded-full"></span> 整体评价
               </h4>
               <p className="text-sm text-on-surface-variant leading-relaxed px-3.5">
                 此幅作品整体色彩过渡非常自然，体现了较好的分层理解。尤其是在花蕊部分的虚实处理上，看得出有一定的功底。针脚绵密，整体结构把握得恰到好处。
               </p>
             </div>
             
             <div>
               <h4 className="flex items-center gap-2 text-sm font-semibold text-on-surface mb-2">
                 <span className="w-1.5 h-4 bg-silk-gold rounded-full"></span> 细节建议
               </h4>
               <div className="bg-[#FFF9EE] rounded-lg p-3 text-sm text-[#8A6721] space-y-2 border border-[#F1E5C6] mx-3.5">
                 <p>1. <span className="font-medium">花瓣边缘：</span>在最外层花瓣的勾勒上可再行斟酌，目前使用的是平针，若改用<span className="font-semibold text-lychee-red">滚针</span>收边，能更好地体现花瓣的立体感和卷曲度。</p>
                 <p>2. <span className="font-medium">色彩明暗：</span>左下侧阴影部分可以再压暗一些，目前的丝线颜色跳跃感稍强，建议增加过渡色。</p>
               </div>
             </div>
           </div>
        </section>
      </main>

      {/* Interaction Bar */}
      <div className="bg-surface border-t border-border-default px-4 pt-3 pb-safe shadow-[0_-8px_24px_rgba(0,0,0,0.04)] flex items-center justify-between z-20 mt-auto flex-shrink-0">
        <div className="flex gap-4">
          <button className="flex items-center justify-center gap-1.5 text-text-secondary active:text-lychee-red transition-colors">
            <ThumbsUp size={20} />
            <span className="text-sm font-medium">收获很大 (12)</span>
          </button>
        </div>
        <button className="bg-lychee-red text-white px-6 py-2 rounded-lg text-sm font-medium active:opacity-90 shadow-sm flex items-center gap-2">
          <MessageSquare size={16} /> 追问大师
        </button>
      </div>
    </div>
  );
}
