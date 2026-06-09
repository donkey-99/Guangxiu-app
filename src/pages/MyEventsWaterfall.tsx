import { ArrowLeft, Calendar, MapPin, Sparkles, SlidersHorizontal, Award } from 'lucide-react';
import { MOCK_DATA } from '../data';
import digitalArtImg from '../assets/images/digital_embroidery_art_1780471766957.png';
import traditionalWorkshopImg from '../assets/images/traditional_embroidery_workshop_1780471785875.png';
import traditionalSalonImg from '../assets/images/traditional_saloon_experience_1780471834090.png';

const PARTICIPATION_EVENTS = [
  {
    id: 'event-1',
    title: '2023 广绣数字艺术展',
    date: '2023年10月12日',
    location: '广州大剧院 · 2楼学术报告厅',
    role: '特邀艺术顾问',
    image: digitalArtImg,
    badge: '学术交流',
    desc: '探讨传统广绣针法与数字媒介的三维融合，展出数字针流刺绣概念模型。'
  },
  {
    id: 'event-2',
    title: '非遗传承人交流分享会',
    date: '2023年09月05日',
    location: '越秀文化馆 · 非遗展示厅',
    role: '非遗传承人会员',
    image: traditionalWorkshopImg,
    badge: '行业峰会',
    desc: '与全省20余位粤绣及传统织造工艺带头人深入交换创新性传承和青年人才培养经验。'
  },
  {
    id: 'event-3',
    title: '岭南刺绣工艺坊 & 文化沙龙',
    date: '2023年08月18日',
    location: '陈家祠艺廊 · 雅集阁',
    role: '主讲导师',
    image: traditionalSalonImg,
    badge: '实操工坊',
    desc: '现场指导30余名高素质青年设计师，进行锁针、洒线、平绣等基础指法交互实践。'
  }
];

export default function MyEventsWaterfall({ onBack, onNavigate }: { onBack: () => void, onNavigate?: (path: string) => void }) {
  
  const handleEventClick = (id: string, index: number) => {
    // Navigate to event details if clicked, default to event-1 or event-2 for existing views
    if (id === 'event-2') {
      onNavigate?.('event-2');
    } else {
      onNavigate?.('event-1');
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#FFFBF9]">
      {/* Header */}
      <header className="px-4 py-3 flex items-center justify-between sticky top-0 z-10 bg-[#FFFBF9]/90 backdrop-blur-md border-b border-[#FBEAD4]/50">
        <button onClick={onBack} className="p-1.5 -ml-1.5 text-lychee-red hover:bg-[#FFF5F3] active:scale-95 transition-all rounded-full flex items-center justify-center focus:outline-none">
          <ArrowLeft size={22} />
        </button>
        <div className="flex items-center gap-1.5">
          <Award size={18} className="text-[#D14936]" />
          <h1 className="font-semibold text-[16px] text-on-surface">我的参会足迹</h1>
        </div>
        <div className="w-8"></div> {/* balanced spacing */}
      </header>

      {/* Main Container */}
      <main className="flex-1 overflow-y-auto px-4 py-4 space-y-4 no-scrollbar pb-24">
        
        {/* User Stats Card */}
        <div className="bg-[#FFF8F0] border border-[#FBEAD4] rounded-2xl p-4 flex items-center justify-between shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-3">
            <img 
              src={MOCK_DATA.user.avatar} 
              alt="My Avatar" 
              className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-sm flex-shrink-0"
            />
            <div>
              <h2 className="text-[14px] font-bold text-on-surface">{MOCK_DATA.user.name}</h2>
              <p className="text-[11px] text-text-secondary mt-0.5">参会活跃度：优秀</p>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[20px] font-bold text-[#D14936] leading-none">3</span>
            <span className="text-[10px] text-text-secondary mt-1">总参会记录</span>
          </div>
        </div>

        {/* 3 Rich Waterfall event cards layout */}
        <div className="space-y-4 pt-1">
          {PARTICIPATION_EVENTS.map((event, index) => (
            <div
              key={event.id}
              onClick={() => handleEventClick(event.id, index)}
              className="bg-white rounded-2xl border border-border-default/60 shadow-[0_2px_12px_rgba(180,100,50,0.04)] overflow-hidden cursor-pointer hover:shadow-md hover:border-[#FBEAD4] active:scale-[0.99] transition-all duration-300 flex flex-col"
            >
              <div className="relative h-[160px] w-full overflow-hidden bg-surface-container">
                <img 
                  src={event.image} 
                  alt={event.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                />
                <span className="absolute top-3.5 right-3.5 bg-[#D14936] text-white text-[11px] px-2.5 py-0.5 rounded-full font-medium shadow-sm">
                  {event.badge}
                </span>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                <div className="absolute bottom-3 left-4 right-4">
                  <h3 className="text-[15.5px] font-bold text-white tracking-wide truncate">{event.title}</h3>
                </div>
              </div>

              <div className="p-4 space-y-3">
                <p className="text-[12.5px] text-text-secondary leading-relaxed line-clamp-2">
                  {event.desc}
                </p>

                <div className="grid grid-cols-1 gap-2 pt-2.5 border-t border-[#FBEAD4]/50 text-[11.5px] text-text-secondary">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={13} className="text-[#D14936]" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin size={13} className="text-[#D14936]" />
                    <span className="truncate">{event.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="bg-[#FFF5F3] text-[#D14936] text-[10.5px] px-2 py-0.5 rounded-md font-semibold font-mono">
                      角色: {event.role}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic decorative element */}
        <div className="flex justify-center items-center gap-1.5 py-6 text-[12px] text-text-placeholder font-medium">
          <Sparkles size={12} className="text-[#D14936]" />
          <span>非遗连结社会 · 针线交织未来</span>
        </div>

      </main>
    </div>
  );
}
