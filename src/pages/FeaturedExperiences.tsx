import { useState } from 'react';
import { ArrowLeft, Search, SlidersHorizontal, MapPin, Clock, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ExperienceItem {
  id: string;
  title: string;
  tag: string;
  category: 'master' | 'heritage' | 'hot' | 'beginner';
  time: string;
  location: string;
  distance: string;
  price: string;
  image: string;
  ratioClass: string; // for different visual heights
  badge?: string;
}

const WATERFALL_ITEMS: ExperienceItem[] = [
  {
    id: "lichee",
    title: "荔枝红广绣针法工作坊",
    tag: "大师班",
    category: "master",
    time: "明晚 19:00",
    location: "越秀区",
    distance: "1.2km",
    price: "¥299",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDLxXzOWdep1J7ZWrrxGD3VE-Ewdwp7uHVM29OCKshLdbCvzi4gXy6sKxLTjhs4yGKg2iUpGajQkYPjp5cLVZDVrHfee3CV4ktqWf_jA4R-huFVtWWz6MPzCzMjmC5Aq0IkGu_dMIT6LqtI9ayBFPs7UDVT9Q8FNAHwoldkt9BfRmz2YI4qhKcv652cbJ-F-Y3uJM-CYUZ1hAmFNV6AY2wDhg87stzvWR5RksGZgZ3VZwk6-6lK0cgFVPYejoU_c3fYUP9MNDCgc74s",
    ratioClass: "h-48",
    badge: "非遗星推"
  },
  {
    id: "1",
    title: "牡丹平绣进阶",
    tag: "大师班",
    category: "master",
    time: "今天 14:00",
    location: "老城区",
    distance: "2.5km",
    price: "¥320",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBh1bDK8Bg82c3j4Nb7_A-QD525oK44IKABqtpuBQGhls7zNNv4xwl41IOscQH2txkv-OTov4lWikxrXqvlSG-fcXrwIlCDRau2_q3eqMQgEc1PGscCBRRpf8t_nCzSpbfqJ-p8n6MZNYKu39zYhTtnTA9mI0dpLK30VXggk2aE28oGpX2hpET_A1SNPoBwFBAWudJvjSqOqp391CwTarq1YtGE8GaIizr-dNC8X3lUMoUEU3B1GK6A0J_8QYhEnYm_MvkSyeBirayp",
    ratioClass: "h-44",
    badge: "大师亲授"
  },
  {
    id: "2",
    title: "岭南风情工作坊",
    tag: "非遗传承",
    category: "heritage",
    time: "周六 10:00",
    location: "荔湾区",
    distance: "4.8km",
    price: "¥260",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAe_nI_C7sVQk7oA9o3WJQ4i_vRQJp8rS3j6V1p_x9kSJQyC42J5R0aJ7l4m199n",
    ratioClass: "h-36"
  },
  {
    id: "3",
    title: "劈针法入门课",
    tag: "新手友好",
    category: "beginner",
    time: "周日 15:30",
    location: "海珠区",
    distance: "1.2km",
    price: "¥199",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC2K7J0T24E5L8N3h2O9V7H9pT4M1gX0sB5pS1i_G9wY1iQW8pY2U6nR8eF4t6j1S4Q8I4g",
    ratioClass: "h-40"
  },
  {
    id: "4",
    title: "羽毛刺绣技巧",
    tag: "大师班",
    category: "master",
    time: "明天 09:00",
    location: "天河区",
    distance: "6.1km",
    price: "¥399",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAn4lm7c-giKGNAT8Ltzf3zWIcGDJaJy7IN6PviHwROtnYUJ5Cjj1TZV4QS606YUrwLPhBaDTWuJvI03WPXRNJy5HEhg5ZPciNJ-cKjhsXriraQmt5hQVlzNWf7cn8vI0vkb5RIazdigOhA9Ipiy6u2yBWtqy8PjDweLX_KJ5c0Prp0EQB0TMsWlFbCwtUVLNkbabNINaaeazlD6wkvTzUmlp8nfswkfhk_e0cOPBvbIZxcfFjTsIe3KFgrd8A12w4e3oZfw-Y0B3bJ",
    ratioClass: "h-52",
    badge: "匠心优选"
  },
  {
    id: "lichee-secondary",
    title: "双面荔枝台屏工作坊",
    tag: "热门推荐",
    category: "hot",
    time: "周五 14:00",
    location: "越秀区",
    distance: "1.2km",
    price: "¥350",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAq9KjgRGT_VgywbeqAUYQ6F3wbq00xDrMSemdHWgfwyaxOqbQh1XJ4bySXckTokFDFiwjyIiHPUu4K8XTOr22YOx5Qo5Iym_EwJV79QdHzXEnDVQ0c-FD6dgzjeL5xQ3qlZLCQKadLpnPgiysD6z2JuwLOYYiVhI4QoyWb1-yHqWmB3IsPgOhG0qZ6oJse5gv71F7LT3oR6kFOXcLMCwegn08uMU5kINz3FZAyrjB2UNHfUkSHyA8v0lKcZ1YIQx-oaSXC2LcGcEdc",
    ratioClass: "h-44",
    badge: "爆款回归"
  }
];

const FILTERS = [
  { id: 'all', label: '全部' },
  { id: 'master', label: '大师班' },
  { id: 'heritage', label: '非遗传承' },
  { id: 'hot', label: '热门推荐' },
  { id: 'beginner', label: '新手入门' }
];

export default function FeaturedExperiences({ onBack, onNavigate }: { onBack: () => void, onNavigate?: (path: string) => void }) {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Filter items
  const filteredItems = WATERFALL_ITEMS.filter(item => {
    // Search query match
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.tag.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Category match
    if (selectedFilter === 'all') return matchesSearch;
    if (selectedFilter === 'master') return matchesSearch && item.category === 'master';
    if (selectedFilter === 'heritage') return matchesSearch && item.category === 'heritage';
    if (selectedFilter === 'hot') return matchesSearch && item.category === 'hot';
    if (selectedFilter === 'beginner') return matchesSearch && item.category === 'beginner';
    return matchesSearch;
  });

  // Distribute items to Left and Right columns for masonry look
  const leftColumnItems: ExperienceItem[] = [];
  const rightColumnItems: ExperienceItem[] = [];

  filteredItems.forEach((item, index) => {
    if (index % 2 === 0) {
      leftColumnItems.push(item);
    } else {
      rightColumnItems.push(item);
    }
  });

  return (
    <div className="flex flex-col h-full bg-[#FAFAFA]" id="featured-experiences-root">
      {/* Header */}
      <header className="px-4 py-3 bg-white sticky top-0 z-20 shadow-sm border-b border-[#F5F5F5]">
        <div className="flex justify-between items-center relative">
          <button onClick={onBack} id="btn-back-featured" className="p-1 -ml-1 text-[#D14936] active:opacity-80">
            <ArrowLeft size={22} className="stroke-[2.5]" />
          </button>

          <AnimatePresence mode="wait">
            {!isSearchOpen ? (
              <motion.span 
                key="title"
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 5 }}
                className="text-[#D14936] text-[16px] font-bold absolute left-1/2 -translate-x-1/2"
              >
                精选体验
              </motion.span>
            ) : (
              <motion.div 
                key="search-box"
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "70%" }}
                exit={{ opacity: 0, width: 0 }}
                className="absolute left-12 flex items-center bg-[#F3F4F6] rounded-full px-3 py-1 mr-4"
              >
                <Search size={16} className="text-gray-400 mr-1.5 flex-shrink-0" />
                <input 
                  type="text"
                  placeholder="搜索精选非遗体验..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent text-xs text-[#333] outline-none w-full"
                  autoFocus
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className="p-0.5 text-gray-400 hover:text-gray-600">
                    <X size={14} />
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center gap-2">
            <button 
              id="btn-toggle-search"
              onClick={() => {
                setIsSearchOpen(!isSearchOpen);
                if (isSearchOpen) setSearchQuery('');
              }}
              className="p-1.5 text-gray-600 hover:text-[#D14936] active:opacity-80 transition-colors"
            >
              {isSearchOpen ? <X size={20} /> : <Search size={20} />}
            </button>
            <button className="p-1.5 text-gray-600 hover:text-[#D14936] active:opacity-80 transition-colors">
              <SlidersHorizontal size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Categories Scrollable Filter */}
      <div className="bg-white py-2.5 px-4 overflow-x-auto no-scrollbar flex gap-2 border-b border-[#F0F0F0] shrink-0">
        {FILTERS.map(f => (
          <button
            key={f.id}
            id={`filter-tab-${f.id}`}
            onClick={() => setSelectedFilter(f.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
              selectedFilter === f.id
                ? 'bg-[#C94738] text-white shadow-sm'
                : 'bg-[#F4F4F5] text-gray-600 active:bg-gray-200'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Waterfall main list */}
      <main className="flex-1 overflow-y-auto px-4 py-4 no-scrollbar pb-10">
        {filteredItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center" id="empty-state">
            <p className="text-gray-400 text-sm">未能找到相关体验项目</p>
            <button 
              onClick={() => { setSelectedFilter('all'); setSearchQuery(''); }}
              className="mt-3 text-xs font-semibold text-[#D14936]"
            >
              重置筛选
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3.5 items-start" id="waterfall-grid">
            
            {/* Left Column Waterfall */}
            <div className="flex flex-col gap-3.5">
              <AnimatePresence mode="popLayout">
                {leftColumnItems.map(item => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    key={item.id} 
                    id={`waterfall-card-${item.id}`}
                    className="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col border border-[#F0F0F0] active:scale-[0.98] cursor-pointer transition-transform duration-100"
                    onClick={() => onNavigate?.(`experience-detail-featured-${item.id}`)}
                  >
                    <div className={`${item.ratioClass} relative w-full overflow-hidden bg-[#EFEFEF]`}>
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover" 
                      />
                      {item.badge && (
                        <div className="absolute top-2 left-2 bg-[#D14936] text-white text-[9px] px-1.5 py-0.5 rounded-sm font-bold tracking-wider shadow-sm">
                          {item.badge}
                        </div>
                      )}
                    </div>
                    <div className="p-3">
                      <span className="text-[10px] text-[#B5935A] font-bold bg-[#FAF6EE] border border-[#F2EADA] px-1.5 py-0.5 rounded-sm inline-block mb-1.5">
                        {item.tag}
                      </span>
                      <h3 className="text-[13.5px] font-bold text-[#333] mb-2 leading-snug break-words tracking-wide">
                        {item.title}
                      </h3>
                      <div className="flex justify-between items-center mt-1 pt-1.5 border-t border-[#F5F5F5]">
                        <span className="text-[14px] font-extrabold text-[#D14936]">{item.price}</span>
                        <span className="text-[10.5px] text-gray-400 font-medium">{item.distance}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Right Column Waterfall */}
            <div className="flex flex-col gap-3.5">
              <AnimatePresence mode="popLayout">
                {rightColumnItems.map(item => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    key={item.id} 
                    id={`waterfall-card-${item.id}`}
                    className="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col border border-[#F0F0F0] active:scale-[0.98] cursor-pointer transition-transform duration-100"
                    onClick={() => onNavigate?.(`experience-detail-featured-${item.id}`)}
                  >
                    <div className={`${item.ratioClass} relative w-full overflow-hidden bg-[#EFEFEF]`}>
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover animate-fade-in" 
                      />
                      {item.badge && (
                        <div className="absolute top-2 left-2 bg-[#B5935A] text-white text-[9px] px-1.5 py-0.5 rounded-sm font-bold tracking-wider shadow-sm">
                          {item.badge}
                        </div>
                      )}
                    </div>
                    <div className="p-3">
                      <span className="text-[10px] text-[#B5935A] font-bold bg-[#FAF6EE] border border-[#F2EADA] px-1.5 py-0.5 rounded-sm inline-block mb-1.5">
                        {item.tag}
                      </span>
                      <h3 className="text-[13.5px] font-bold text-[#333] mb-2 leading-snug break-words tracking-wide">
                        {item.title}
                      </h3>
                      <div className="flex justify-between items-center mt-1 pt-1.5 border-t border-[#F5F5F5]">
                        <span className="text-[14px] font-extrabold text-[#D14936]">{item.price}</span>
                        <span className="text-[10.5px] text-gray-400 font-medium">{item.distance}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

          </div>
        )}
      </main>
    </div>
  );
}
