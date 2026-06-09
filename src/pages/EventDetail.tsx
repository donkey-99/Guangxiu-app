import { ArrowLeft, Share2, MapPin, Calendar, Users, Star, MessageSquare } from 'lucide-react';

const EVENTS_DATA: Record<string, any> = {
  '1': {
    title: '2023 广绣数字艺术展',
    location: '广州大剧院',
    time: '2023年10月12日 14:00-18:00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCIZ7vHiYEVy9nutbhwwyQWQ7jYjAM017acq9OqMsArFj5kA1nGVh1MIeRKXZmXl04GOZxVSC4mvzMbIdskAo0CUsgWPqDXoYyMiU_-ch2pXgoBr_s-vdiP3MvNkW7E3UuqUWibNUZR6lLMcxqNmNPG4zc9daHJZAPeq7IbMT2zgC27OD_IWXQ7k7OXp49BbTd3YixZSjmjISIoUo9RRMi699TNq41xhAK4Uu_zb_mVAXoM3NtXcs2D0xmYupxpynOxj4PevbsfTtqG',
    desc: '本次展览汇集近百件广绣珍品，通过数字化手段沉浸式展现广绣的针法之美。在虚拟与现实的交叠中体验非遗的现代生命力。',
    guest: '张秋水大师',
    guestDesc: '国家级非物质文化遗产项目（广绣）代表性传承人'
  },
  '2': {
    title: '非遗传承人交流分享会',
    location: '越秀文化馆 2楼',
    time: '2023年9月05日 09:30-12:00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBp198dM5m1kP3XnRQkP4fUe5-P6TfGE9m5xR7C5_59b4eX225V8d5T8I297QxS8c5eM1yG6-9D3E64vTGE-e9cK3b2_D5R80W24o3t0w6K7R5h5Q0U-0w8u64A3Q4F9c2G7O8dJ4i6qG1F5e0k3y6d9B5H8K1r2p1l4n5t2y2k1d3Q6d7R4c2V3I1r2T',
    desc: '围绕“数字时代的非遗生存与发展”这一主题，多位非遗传承人齐聚一堂，分享他们在技艺传承、创新实践中的心得体会。',
    guest: '陈韵大师',
    guestDesc: '广绣省级代表性传承人'
  }
};

export default function EventDetail({ eventId, onBack }: { eventId: string, onBack: () => void }) {
  const data = EVENTS_DATA[eventId] || EVENTS_DATA['1'];

  return (
    <div className="flex flex-col h-full bg-[#FFFBF9]">
      <header className="px-4 py-3 flex justify-between items-center bg-[#FFFBF9]/90 backdrop-blur sticky top-0 z-10 border-b border-border-default/50">
        <button onClick={onBack} className="p-1 -ml-1 text-on-surface active:opacity-80">
          <ArrowLeft size={24} />
        </button>
        <h1 className="font-semibold text-lg text-on-surface">参会详情</h1>
        <button className="p-1 -mr-1 text-on-surface active:opacity-80">
          <Share2 size={24} />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {/* Cover Image */}
        <div className="h-64 relative bg-surface-dim">
          <img src={data.image} alt={data.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4">
            <h2 className="text-white text-xl font-bold mb-1 drop-shadow-md">{data.title}</h2>
          </div>
        </div>

        {/* Info */}
        <div className="p-4 bg-white border-b border-border-default mb-2 shadow-sm">
          <div className="flex items-start gap-3 mb-3">
            <Calendar size={18} className="text-lychee-red mt-0.5" />
            <div>
              <p className="text-sm font-medium text-on-surface">时间</p>
              <p className="text-sm text-text-secondary mt-0.5">{data.time}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin size={18} className="text-lychee-red mt-0.5" />
            <div>
              <p className="text-sm font-medium text-on-surface">地点</p>
              <p className="text-sm text-text-secondary mt-0.5">{data.location}</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-4 py-5 bg-white mb-2 shadow-sm border-y border-border-default">
          <h3 className="font-bold text-on-surface mb-3 flex items-center gap-2">
            <span className="w-1.5 h-4 bg-lychee-red rounded-sm"></span> 活动简介
          </h3>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            {data.desc}
          </p>
        </div>

        {/* Guest */}
        <div className="px-4 py-5 bg-white shadow-sm border-t border-border-default">
          <h3 className="font-bold text-on-surface mb-3 flex items-center gap-2">
            <span className="w-1.5 h-4 bg-lychee-red rounded-sm"></span> 特邀嘉宾
          </h3>
          <div className="flex items-center gap-3">
             <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-dim">
               <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlAaqPcAJoW-2MogaMMO43yC8tSO7Eo9ZblcYIr7IDe_qobDjaSy0fWw6pD7AEIA8yqrKHODaT5-qN3h9ItM2QIPknkZBJZKe-aq7cBnrJ9SdqIHXvfUNe_KOOlfTveW7dok9SjDZbMgOX0Gu-WMqbwRI2RyOQxopMkeORnaV9m273OudjUcazk4DfVUq3dWTd6_bqaeH1TK1M9p6bidG69TicsCNlaDRMT5VSc-_GhQcIBiZdu5X5B--h9WeX2men2lwk64JTgtMy" alt="Guest" className="w-full h-full object-cover" />
             </div>
             <div>
                <p className="font-medium text-on-surface">{data.guest}</p>
                <p className="text-xs text-text-secondary mt-0.5">{data.guestDesc}</p>
             </div>
          </div>
        </div>
      </main>

    </div>
  );
}
