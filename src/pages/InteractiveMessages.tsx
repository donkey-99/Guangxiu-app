import { ArrowLeft, MoreVertical, Heart, UserPlus } from 'lucide-react';

export default function InteractiveMessages({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-col h-full bg-background-page">
      <header className="px-4 py-3 flex justify-between items-center bg-surface sticky top-0 z-10 shadow-sm relative border-b border-border-default/50">
        <button onClick={onBack} className="text-on-surface p-1 -ml-1 active:opacity-80">
          <ArrowLeft size={24} className="text-lychee-red" />
        </button>
        <h1 className="font-semibold text-lg text-on-surface absolute left-1/2 -translate-x-1/2">互动消息</h1>
        <button className="text-text-secondary active:opacity-80">
          <MoreVertical size={24} />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-4 space-y-4 no-scrollbar pb-6">
        
        {/* Card 1 */}
        <div className="bg-surface-container-lowest rounded-xl shadow-sm p-4 flex gap-4 border border-border-default">
          <div className="w-12 h-12 rounded-full bg-surface-red-light flex items-center justify-center flex-shrink-0">
            <Heart size={24} className="text-lychee-red fill-lychee-red/20" />
          </div>
          <div className="flex-1 flex justify-between items-start gap-4">
            <div>
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-semibold text-base text-on-surface">点赞</h3>
                <span className="text-xs text-text-secondary">11:45</span>
              </div>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                李华 点赞了您的作品《夏日荔韵》。
              </p>
            </div>
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLxXzOWdep1J7ZWrrxGD3VE-Ewdwp7uHVM29OCKshLdbCvzi4gXy6sKxLTjhs4yGKg2iUpGajQkYPjp5cLVZDVrHfee3CV4ktqWf_jA4R-huFVtWWz6MPzCzMjmC5Aq0IkGu_dMIT6LqtI9ayBFPs7UDVT9Q8FNAHwoldkt9BfRmz2YI4qhKcv652cbJ-F-Y3uJM-CYUZ1hAmFNV6AY2wDhg87stzvWR5RksGZgZ3VZwk6-6lK0cgFVPYejoU_c3fYUP9MNDCgc74s" alt="Work" className="w-14 h-14 rounded overflow-hidden object-cover shadow-sm flex-shrink-0" />
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-surface-container-lowest rounded-xl shadow-sm p-4 flex gap-4 border border-border-default">
          <div className="w-12 h-12 rounded-full bg-surface-red-light flex items-center justify-center flex-shrink-0">
            <Heart size={24} className="text-lychee-red fill-lychee-red/20" />
          </div>
          <div className="flex-1 flex justify-between items-start gap-4">
            <div>
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-semibold text-base text-on-surface">点赞</h3>
                <span className="text-xs text-text-secondary">昨天</span>
              </div>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                王芳 点赞了您的参会记录。
              </p>
            </div>
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAq9KjgRGT_VgywbeqAUYQ6F3wbq00xDrMSemdHWgfwyaxOqbQh1XJ4bySXckTokFDFiwjyIiHPUu4K8XTOr22YOx5Qo5Iym_EwJV79QdHzXEnDVQ0c-FD6dgzjeL5xQ3qlZLCQKadLpnPgiysD6z2JuwLOYYiVhI4QoyWb1-yHqWmB3IsPgOhG0qZ6oJse5gv71F7LT3oR6kFOXcLMCwegn08uMU5kINz3FZAyrjB2UNHfUkSHyA8v0lKcZ1YIQx-oaSXC2LcGcEdc" alt="Event" className="w-14 h-14 rounded overflow-hidden object-cover shadow-sm flex-shrink-0" />
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-surface-container-lowest rounded-xl shadow-sm p-4 flex gap-4 border border-border-default">
          <div className="w-12 h-12 rounded-full bg-surface-gold-light flex items-center justify-center flex-shrink-0 text-silk-gold">
            <UserPlus size={24} className="fill-silk-gold/20" />
          </div>
          <div className="flex-1 flex justify-between items-center gap-2">
            <div>
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-semibold text-base text-on-surface">关注</h3>
                <span className="text-xs text-text-secondary hidden">10月12日</span>
              </div>
              <p className="text-sm text-on-surface-variant">
                一名新用户关注了您。
              </p>
              <p className="text-xs text-text-secondary mt-1">10月12日</p>
            </div>
            <button className="bg-lychee-red text-white text-xs px-4 py-1.5 rounded font-medium flex-shrink-0 active:opacity-80">
              回关
            </button>
          </div>
        </div>

      </main>
    </div>
  );
}
