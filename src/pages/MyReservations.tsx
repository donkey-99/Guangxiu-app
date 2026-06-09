import { useState } from 'react';
import { ArrowLeft, MoreHorizontal, Calendar, MapPin, Edit, QrCode, MessageSquare, Star, Sparkles } from 'lucide-react';

const RESERVATIONS = [
  {
    id: 1,
    title: '荔枝红广绣工作坊',
    time: '今天 14:00',
    location: '越秀区非遗中心',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAq9KjgRGT_VgywbeqAUYQ6F3wbq00xDrMSemdHWgfwyaxOqbQh1XJ4bySXckTokFDFiwjyIiHPUu4K8XTOr22YOx5Qo5Iym_EwJV79QdHzXEnDVQ0c-FD6dgzjeL5xQ3qlZLCQKadLpnPgiysD6z2JuwLOYYiVhI4QoyWb1-yHqWmB3IsPgOhG0qZ6oJse5gv71F7LT3oR6kFOXcLMCwegn08uMU5kINz3FZAyrjB2UNHfUkSHyA8v0lKcZ1YIQx-oaSXC2LcGcEdc',
    status: 'ongoing',
    detailPath: 'reservation-detail-1',
    isCircularImg: false,
    heightClass: 'h-36'
  },
  {
    id: 2,
    title: '牡丹绣法进阶班',
    time: '10月12日 09:30',
    location: '陈家祠绣坊',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBh1bDK8Bg82c3j4Nb7_A-QD525oK44IKABqtpuBQGhls7zNNv4xwl41IOscQH2txkv-OTov4lWikxrXqvlSG-fcXrwIlCDRau2_q3eqMQgEc1PGscCBRRpf8t_nCzSpbfqJ-p8n6MZNYKu39zYhTtnTA9mI0dpLK30VXggk2aE28oGpX2hpET_A1SNPoBwFBAWudJvjSqOqp391CwTarq1YtGE8GaIizr-dNC8X3lUMoUEU3B1GK6A0J_8QYhEnYm_MvkSyeBirayp',
    status: 'ongoing',
    detailPath: 'reservation-detail-2',
    isCircularImg: false,
    heightClass: 'h-44'
  },
  {
    id: 3,
    title: '金凤呈祥主题绣座',
    time: '10月5日 15:00',
    location: '南海神庙工艺坊',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNJy0oFEauwUcyR-sn0dqNblKbXvvG_csFBNKGTq51_EOMjANOQepSeCjhfIe-6u1-5ls4i7ABRkT5FWB5IQeyTY_VLetdbPTJrJBuqIsU1cv8KsE8BA4I-yRCuvFMWlk3IuPyXt11inIxpjlN371_g4ytjBsQhGSIcf0d3zZEn7K1f8CC7uFj0Hx0PR1xHTw1L6yPDaYWXKcgGjy6p6EPragj5rI_tFZXVZIPXrf-PwyT9GZWndWHquW8r6tQkIr9zxOuHIERS874',
    status: 'completed',
    detailPath: 'reservation-detail-3',
    isCircularImg: true,
    heightClass: 'h-32'
  },
  {
    id: 4,
    title: '岭南花果传统技艺',
    time: '9月28日 10:00',
    location: '广州市文化馆',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrH-v3eKk_tJd2E4Qx1z8K-uA5FvR5y18gK8tP2w9pG4O7t9s1u2mG4a1V1tG0aL5qZ4h4I4tq4eR9r2iX5A9L4e5C9v4G7s9W7H',
    status: 'completed',
    detailPath: 'reservation-detail-4',
    isCircularImg: false,
    heightClass: 'h-32'
  }
];

export default function MyReservations({ onBack, onNavigate }: { onBack: () => void, onNavigate: (path: string) => void }) {
  const [activeTab, setActiveTab] = useState<'all' | 'ongoing' | 'completed' | 'cancelled'>('all');

  const filtered = RESERVATIONS.filter(item => {
    if (activeTab === 'all') return true;
    return item.status === activeTab;
  });

  const leftCol = filtered.filter((_, idx) => idx % 2 === 0);
  const rightCol = filtered.filter((_, idx) => idx % 2 !== 0);

  return (
    <div className="flex flex-col h-full bg-background-page">
      <header className="px-4 py-3 flex justify-between items-center bg-surface sticky top-0 z-10 shadow-sm relative">
        <button onClick={onBack} className="text-on-surface p-1 -ml-1 active:opacity-80">
          <ArrowLeft size={24} />
        </button>
        <h1 className="font-semibold text-lg text-on-surface absolute left-1/2 -translate-x-1/2">我的预约</h1>
        <button className="text-on-surface active:opacity-80">
          <MoreHorizontal size={24} />
        </button>
      </header>

      {/* Tabs */}
      <div className="px-5 bg-[#FFFBF9] sticky top-[48px] z-10 flex gap-6 justify-between border-b border-border-default/50">
        {[
          { id: 'all', label: '全部' },
          { id: 'ongoing', label: '进行中' },
          { id: 'completed', label: '已完成' },
          { id: 'cancelled', label: '已取消' }
        ].map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-3 text-[14px] font-medium whitespace-nowrap active:opacity-80 relative transition-colors focus:outline-none ${
                isActive ? 'text-[#D14936] font-bold' : 'text-text-secondary hover:text-on-surface'
              }`}
            >
              <span>{tab.label}</span>
              {isActive && (
                <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#D14936] rounded-full animate-in fade-in zoom-in-75 duration-200" />
              )}
            </button>
          );
        })}
      </div>

      <main className="flex-1 overflow-y-auto px-4 py-4 no-scrollbar pb-6">
        
        {/* Empty state for cancelled / no items */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center text-text-placeholder">
            <svg className="w-12 h-12 stroke-[1.2] opacity-40 mb-2.5 text-[#CDA16A]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2"/>
              <path d="M15 9L9 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M9 9L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <p className="text-xs font-semibold text-text-secondary">
              {activeTab === 'cancelled' ? '暂无已取消的线上或线下预约' : '暂无对应预约数据'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 items-start animate-in fade-in duration-300 select-none">
            
            {/* Left Column */}
            <div className="flex flex-col gap-3">
              {leftCol.map(item => (
                <div 
                   key={item.id} 
                   className="bg-surface-container-lowest rounded-xl shadow-xs overflow-hidden flex flex-col border border-border-default cursor-pointer hover:border-[#D14936]/30 transition-all duration-300"
                   onClick={() => onNavigate(item.detailPath)}
                >
                  <div className={`relative ${item.isCircularImg ? 'p-2 flex justify-center bg-[#FDFBF9]' : item.heightClass}`}>
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className={`${item.isCircularImg ? 'w-32 h-32 object-cover rounded-full border-4 border-[#CDA16A]' : 'w-full h-full object-cover'}`} 
                    />
                    <div className={`absolute top-2 right-2 text-white text-[10px] px-2 py-0.5 rounded backdrop-blur-sm font-semibold ${item.status === 'ongoing' ? 'bg-[#D14936]' : 'bg-black/40'}`}>
                      {item.status === 'ongoing' ? '已预约' : '已完成'}
                    </div>
                  </div>
                  <div className="p-3 pb-2">
                    <h3 className="text-xs font-bold text-on-surface mb-2 leading-snug line-clamp-1">{item.title}</h3>
                    <p className="text-[#8E7873] text-[10px] flex items-center mb-1 font-semibold">
                      <Calendar size={12} className="mr-1 text-[#CDA16A] flex-shrink-0" /> {item.time}
                    </p>
                    <p className="text-[#8E7873] text-[10px] flex items-center font-semibold">
                      <MapPin size={12} className="mr-1 text-[#CDA16A] flex-shrink-0" /> {item.location}
                    </p>
                  </div>
                  

                </div>
              ))}
            </div>

            {/* Right Column */}
            <div className="flex flex-col gap-3">
              {rightCol.map(item => (
                <div 
                   key={item.id} 
                   className="bg-surface-container-lowest rounded-xl shadow-xs overflow-hidden flex flex-col border border-border-default cursor-pointer hover:border-[#D14936]/30 transition-all duration-300"
                   onClick={() => onNavigate(item.detailPath)}
                >
                  <div className={`relative ${item.isCircularImg ? 'p-2 flex justify-center bg-[#FDFBF9]' : item.heightClass}`}>
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className={`${item.isCircularImg ? 'w-32 h-32 object-cover rounded-full border-4 border-[#CDA16A]' : 'w-full h-full object-cover'}`} 
                    />
                    <div className={`absolute top-2 right-2 text-white text-[10px] px-2 py-0.5 rounded backdrop-blur-sm font-semibold ${item.status === 'ongoing' ? 'bg-[#D14936]' : 'bg-black/40'}`}>
                      {item.status === 'ongoing' ? '已预约' : '已完成'}
                    </div>
                  </div>
                  <div className="p-3 pb-2">
                    <h3 className="text-xs font-bold text-on-surface mb-2 leading-snug line-clamp-1">{item.title}</h3>
                    <p className="text-[#8E7873] text-[10px] flex items-center mb-1 font-semibold">
                      <Calendar size={12} className="mr-1 text-[#CDA16A] flex-shrink-0" /> {item.time}
                    </p>
                    <p className="text-[#8E7873] text-[10px] flex items-center font-semibold">
                      <MapPin size={12} className="mr-1 text-[#CDA16A] flex-shrink-0" /> {item.location}
                    </p>
                  </div>



                </div>
              ))}
            </div>

          </div>
        )}

        <div className="mt-8 mb-4 flex flex-col items-center opacity-40">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="4" y="5" width="16" height="4" rx="1" stroke="currentColor" strokeWidth="2"/>
            <rect x="5" y="9" width="14" height="10" rx="1" stroke="currentColor" strokeWidth="2"/>
            <path d="M9 13H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <span className="text-xs text-text-secondary mt-2">没有更多了</span>
        </div>

      </main>
    </div>
  );
}
