import { Search, MapPin, ChevronRight, Heart, MessageCircle, MoreVertical, Tag, Lock, HelpCircle } from 'lucide-react';
import { MOCK_DATA } from '../data';
import digitalArtImg from '../assets/images/digital_embroidery_art_1780471766957.png';
import traditionalWorkshopImg from '../assets/images/traditional_embroidery_workshop_1780471785875.png';

export default function ProfilePage({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const { user, works } = MOCK_DATA;

  // Mock events data for the new section
  const events = [
    {
      id: 1,
      title: '2023 广绣数字艺术展',
      desc: '广州大剧院 · 10月12日',
      image: digitalArtImg
    },
    {
      id: 2,
      title: '非遗传承人交流分享会',
      desc: '越秀文化馆 · 9月05日',
      image: traditionalWorkshopImg
    }
  ];

  return (
    <div className="flex flex-col h-full bg-[#FFFBF9]">
      {/* Top Bar */}
      <header className="px-4 py-3 flex justify-between items-center sticky top-0 z-10 bg-[#FFFBF9]/80 backdrop-blur-md">
        <button className="p-1 -ml-1 text-lychee-red active:opacity-80">
          <MapPin size={22} />
        </button>
        <h1 className="font-semibold text-[17px] text-lychee-red letter-spacing-1">和·拍</h1>
        <button className="p-1 -mr-1 text-lychee-red active:opacity-80">
          <Search size={22} />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-4 space-y-6 no-scrollbar pb-24">
        
        {/* Profile Card */}
        <section className="bg-[#FFF8F0] rounded-xl shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-[#FBEAD4] overflow-hidden">
          <div className="p-5">
            <div className="flex items-start gap-4 mb-5">
              <div 
                onClick={() => onNavigate?.('edit-profile')}
                className="cursor-pointer active:scale-95 transition-all"
              >
                <img alt="User Avatar" className="w-[60px] h-[60px] rounded-full object-cover flex-shrink-0" src={user.avatar} />
              </div>
              <div className="flex-1 pt-0.5">
                <div 
                  onClick={() => onNavigate?.('edit-profile')}
                  className="cursor-pointer group/info select-none active:opacity-80 transition-opacity mb-2.5"
                >
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <h2 className="text-[17px] font-semibold text-on-surface leading-none group-hover/info:text-[#D14936] transition-colors">{user.name}</h2>
                    <ChevronRight size={15} className="text-text-placeholder group-hover/info:text-[#D14936] group-hover/info:translate-x-0.5 transition-all" />
                  </div>
                  <p className="text-[12.5px] text-text-secondary leading-normal">{user.tagline}</p>
                </div>
                
                {/* Social links */}
                <div className="flex items-center justify-start gap-3.5 pt-0.5">
                  <button 
                    onClick={() => onNavigate?.('following-list')}
                    className="bg-[#FFF0EB] hover:bg-[#FEE4DB] border border-[#FCD6C9]/40 text-text-secondary hover:text-[#D14936] active:scale-95 transition-all flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium focus:outline-none shadow-[0_1px_4px_rgba(209,73,54,0.02)] group/btn cursor-pointer select-none"
                  >
                    <span className="font-bold text-[13px] text-[#D14936] font-mono">48</span>
                    <span>关注</span>
                    <ChevronRight size={11.5} className="text-[#D14936]/70 group-hover/btn:translate-x-0.5 transition-transform" />
                  </button>
                  <button 
                    onClick={() => onNavigate?.('followers-list')}
                    className="bg-[#FFF0EB] hover:bg-[#FEE4DB] border border-[#FCD6C9]/40 text-text-secondary hover:text-[#D14936] active:scale-95 transition-all flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium focus:outline-none shadow-[0_1px_4px_rgba(209,73,54,0.02)] group/btn cursor-pointer select-none"
                  >
                    <span className="font-bold text-[13px] text-[#D14936] font-mono">1.2k</span>
                    <span>粉丝</span>
                    <ChevronRight size={11.5} className="text-[#D14936]/70 group-hover/btn:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
            
            {/* Stats */}
            <div className="flex justify-between items-center pt-4 border-t border-[#F5DFCD]/50 px-2 relative">
               {/* Vertical dividers */}
               <div className="absolute left-1/3 top-1/2 -translate-y-1/2 w-px h-8 bg-[#F5DFCD]/60"></div>
               <div className="absolute left-2/3 top-1/2 -translate-y-1/2 w-px h-8 bg-[#F5DFCD]/60"></div>

               <div className="flex flex-col items-center flex-1">
                <span className="text-xl font-medium text-[#D14936] leading-none mb-1.5">{user.stats.works}</span>
                <span className="text-[13px] text-text-secondary">作品</span>
              </div>
              <div className="flex flex-col items-center flex-1">
                <span className="text-xl font-medium text-[#D14936] leading-none mb-1.5">{user.stats.reviews}</span>
                <span className="text-[13px] text-text-secondary">点评</span>
              </div>
              <div className="flex flex-col items-center flex-1">
                <span className="text-xl font-medium text-[#D14936] leading-none mb-1.5">{user.stats.attendances}</span>
                <span className="text-[13px] text-text-secondary">参会</span>
              </div>
            </div>
          </div>
        </section>

        {/* 参会记录 */}
        <section>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-[15px] font-bold text-on-surface">参会记录</h3>
            <button 
              onClick={() => onNavigate?.('my-events-waterfall')}
              className="text-[12.5px] text-[#D14936] hover:opacity-80 active:scale-95 transition-all flex items-center gap-1 focus:outline-none font-medium"
            >
              <span>足迹画廊</span>
              <ChevronRight size={15} />
            </button>
          </div>
          <div className="flex overflow-x-auto gap-3 no-scrollbar pb-1 snap-x">
            {events.map((ev, index) => (
              <div 
                key={ev.id} 
                className="snap-center w-[200px] flex-shrink-0 bg-white rounded-[12px] shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-border-default/60 overflow-hidden cursor-pointer active:opacity-90"
                onClick={() => onNavigate?.(`event-${index + 1}`)}
              >
                <div className="h-[110px] w-full bg-surface-dim relative">
                  <img src={ev.image} alt={ev.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="p-3">
                  <h4 className="text-[14px] font-medium text-on-surface mb-1 truncate">{ev.title}</h4>
                  <p className="text-[12px] text-text-secondary truncate">{ev.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 我的作品 */}
        <section>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-[15px] font-bold text-on-surface">我的作品</h3>
            <button 
              onClick={() => onNavigate?.('my-artworks-waterfall')}
              className="text-[12.5px] text-[#D14936] hover:opacity-80 active:scale-95 transition-all flex items-center gap-1 focus:outline-none font-medium"
            >
              <span>全部画廊</span>
              <ChevronRight size={15} />
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            {works.map((work, idx) => (
              <div 
                key={work.id} 
                className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-border-default/60 overflow-hidden cursor-pointer active:opacity-90"
                onClick={() => onNavigate?.(`artwork-${idx + 1}`)}
              >
                <div className="relative pb-[100%] bg-surface-container">
                  <img alt={work.title} className="absolute top-0 left-0 w-full h-full object-cover" src={work.image} />
                </div>
                <div className="p-3">
                  <div className="flex justify-between items-center mb-1.5">
                    <h4 className="text-[14px] text-on-surface truncate pr-2">{work.title}</h4>
                    <MoreVertical size={14} className="text-text-placeholder flex-shrink-0" />
                  </div>
                  <div className="flex items-center gap-3 text-[12px] text-text-secondary">
                    <div className="flex items-center gap-1">
                      <Heart size={14} className="text-[#D14936]" />
                      <span>{work.likes}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle size={14} className="text-[#D14936]" />
                      <span>{work.comments}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Settings List */}
        <section className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(0,0,0,0.02)] border border-border-default/60 overflow-hidden">
          <div 
            onClick={() => onNavigate?.('interest-tags')}
            className="flex items-center justify-between px-4 py-3.5 border-b border-border-default/50 active:bg-surface-container transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3 text-on-surface">
               <Tag className="text-text-secondary" size={20} />
               <span className="text-[14px]">兴趣标签</span>
            </div>
            <ChevronRight size={18} className="text-text-placeholder" />
          </div>
          
          <div 
            onClick={() => onNavigate?.('privacy-settings')}
            className="flex items-center justify-between px-4 py-3.5 border-b border-border-default/50 active:bg-surface-container transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3 text-on-surface">
               <Lock className="text-text-secondary" size={20} />
               <span className="text-[14px]">隐私设置</span>
            </div>
            <ChevronRight size={18} className="text-text-placeholder" />
          </div>
          
          <div 
            onClick={() => onNavigate?.('help-support')}
            className="flex items-center justify-between px-4 py-3.5 active:bg-surface-container transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3 text-on-surface">
               <HelpCircle className="text-text-secondary" size={20} />
               <span className="text-[14px]">帮助与客服</span>
            </div>
            <ChevronRight size={18} className="text-text-placeholder" />
          </div>
        </section>

      </main>
    </div>
  );
}
