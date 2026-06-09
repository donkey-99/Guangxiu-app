import { MapPin, Search, ScanLine, Clock, ChevronRight, Compass, LocateFixed, Edit, QrCode, MessageSquare } from 'lucide-react';
import { MOCK_DATA } from '../data';

export default function HomePage({ onNavigate }: { onNavigate?: (path: string) => void }) {
  return (
    <div className="flex flex-col h-full bg-background-page">
      {/* Header */}
      <header className="px-4 py-3 bg-surface shadow-sm sticky top-0 z-10">
        <div className="flex justify-between items-center w-full">
          <button className="flex items-center text-lychee-red active:opacity-80 transition-opacity">
            <MapPin size={20} className="mr-1" />
            <span className="font-semibold text-lg">广州</span>
          </button>
          
          <div className="flex-1 mx-4 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={16} className="text-text-placeholder" />
            </div>
            <input 
              className="w-full bg-surface-container-low text-on-surface-variant text-sm rounded-full py-2 pl-9 pr-4 outline-none focus:ring-1 focus:ring-silk-gold" 
              placeholder="搜索广绣体验..." 
              type="text" 
            />
          </div>
          
          <button className="text-on-surface-variant active:opacity-80 transition-opacity">
            <ScanLine size={24} />
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto px-4 py-4 space-y-8 no-scrollbar pb-6">
        
        {/* My Reservations */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-on-surface">我的预约</h2>
            <button 
              className="text-sm text-text-secondary flex items-center active:opacity-80"
              onClick={() => onNavigate?.('my-reservations')}
            >
              全部 <ChevronRight size={16} />
            </button>
          </div>
          <div className="flex overflow-x-auto gap-4 no-scrollbar pb-2 -mx-4 px-4 snap-x">
            {MOCK_DATA.reservations.map(res => (
              <div 
                key={res.id} 
                onClick={() => onNavigate?.(`reservation-detail-home-${res.id}`)}
                className="snap-center min-w-[220px] bg-surface-container-lowest rounded-xl shadow-xs overflow-hidden flex-shrink-0 border border-border-default hover:border-[#D14936]/30 cursor-pointer transition-all flex flex-col"
              >
                <div>
                  <img src={res.image} alt={res.title} referrerPolicy="no-referrer" className="w-full h-32 object-cover" />
                  <div className="p-3">
                    <h3 className="text-base font-bold text-on-surface mb-2 truncate">{res.title}</h3>
                    <div className="space-y-1.5">
                      <p className="text-xs text-[#5A413B] flex items-center font-semibold">
                        <Clock size={13} className="mr-1.5 text-[#CDA16A]" /> {res.time}
                      </p>
                      <p className="text-xs text-[#5A413B] flex items-center font-semibold">
                        <MapPin size={13} className="mr-1.5 text-[#CDA16A]" /> {res.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Featured */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-on-surface">精选体验</h2>
            <button 
              className="text-sm text-lychee-red flex items-center active:opacity-80"
              onClick={() => onNavigate?.('featured-experiences')}
            >
              发现更多 <ChevronRight size={16} />
            </button>
          </div>
          <div className="flex overflow-x-auto gap-3 no-scrollbar pb-2 -mx-4 px-4 snap-x">
            {MOCK_DATA.featured.map(item => (
              <div 
                key={item.id} 
                className="snap-center w-[160px] bg-surface-container-lowest rounded-lg shadow-sm flex-shrink-0 border border-border-default active:opacity-90 cursor-pointer transition-opacity"
                onClick={() => onNavigate?.(`experience-detail-${item.id}`)}
              >
                <div className="h-24 relative rounded-t-lg overflow-hidden group">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                </div>
                <div className="p-2.5">
                  <h3 className="text-sm font-medium text-on-surface truncate">{item.title}</h3>
                  <div className="mt-1.5 flex items-center gap-1.5">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded border ${item.tag === '大师' ? 'bg-surface-red-light text-lychee-red border-lychee-red/20' : 'bg-surface-gold-light text-silk-gold border-silk-gold/20'}`}>
                      {item.tag}
                    </span>
                    <span className="text-[10px] text-text-secondary">{item.distance}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Map */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-on-surface">绣坊地图</h2>
          </div>
          <div 
            onClick={() => onNavigate?.('embroidery-map-detail')}
            className="relative rounded-xl overflow-hidden shadow-sm h-48 border border-border-default cursor-pointer active:scale-[0.99] hover:border-[#D14936]/40 transition-all group"
          >
            <img alt="绣坊地图" className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIZ7vHiYEVy9nutbhwwyQWQ7jYjAM017acq9OqMsArFj5kA1nGVh1MIeRKXZmXl04GOZxVSC4mvzMbIdskAo0CUsgWPqDXoYyMiU_-ch2pXgoBr_s-vdiP3MvNkW7E3UuqUWibNUZR6lLMcxqNmNPG4zc9daHJZAPeq7IbMT2zgC27OD_IWXQ7k7OXp49BbTd3YixZSjmjISIoUo9RRMi699TNq41xhAK4Uu_zb_mVAXoM3NtXcs2D0xmYupxpynOxj4PevbsfTtqG" />
            
            <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-2 rounded-lg shadow-sm border border-border-default flex items-center gap-2">
              <Compass size={18} className="text-lychee-red" />
              <span className="text-xs font-semibold text-on-surface">附近有 8 家开放绣坊</span>
            </div>
            
            <div className="absolute bottom-3 right-3 bg-lychee-red text-white p-2 rounded-full shadow-lg group-hover:scale-105 transition-transform">
              <LocateFixed size={20} />
            </div>
          </div>
        </section>
        
      </main>
    </div>
  );
}
