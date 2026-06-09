import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Search, MapPin, Navigation, Phone, Clock, Star, Compass, Filter, Sparkles, SlidersHorizontal, List, Map, ChevronRight, Check } from 'lucide-react';
import { MOCK_DATA } from '../data';
import { motion, AnimatePresence } from 'motion/react';

interface WorkshopLocation {
  id: string;
  name: string;
  category: 'master' | 'digital' | 'experience' | 'all';
  categoryLabel: string;
  lat: number; // For visualization or coordinate reference
  lng: number;
  x: number;   // coordinate on interactive map (percent)
  y: number;   // coordinate on interactive map (percent)
  distance: string;
  rating: number;
  reviews: number;
  address: string;
  phone: string;
  hours: string;
  master: string;
  desc: string;
  tag: string;
  specialty: string;
}

const MAP_LOCATIONS: WorkshopLocation[] = [
  {
    id: 'loc-1',
    name: '陈家祠 2号非遗绣坊',
    category: 'master',
    categoryLabel: '大师工坊',
    lat: 23.1256,
    lng: 113.2452,
    x: 32,
    y: 38,
    distance: '1.2km',
    rating: 4.9,
    reviews: 142,
    address: '广州市荔湾区中山七路陈家祠中路2栋',
    phone: '020-8138xxxx',
    hours: '09:00 - 18:00',
    master: '梁国兴 (高级传承人)',
    desc: '座落在百年书院深处的青砖木雕套房中，专注传授粤绣“荔枝红”金丝平绣及洒线针法。刺绣香茗环绕，环境静谧高雅。',
    tag: '百年传承',
    specialty: '荔枝立体锁针绣'
  },
  {
    id: 'loc-2',
    name: '沙面欧陆文化绣馆',
    category: 'experience',
    categoryLabel: '互动体验',
    lat: 23.1098,
    lng: 113.2395,
    x: 22,
    y: 64,
    distance: '2.5km',
    rating: 4.8,
    reviews: 98,
    address: '广州市荔湾区沙面北街5号复古红砖楼',
    phone: '020-8121xxxx',
    hours: '10:00 - 21:00',
    master: '林雅姿 (新锐设计师)',
    desc: '江畔绿荫掩映下的复古洋房。将现代时尚印花与非遗针法融合，提供“零基础”轻刺绣，两小时内即可编织并带走精美书签或手提袋。',
    tag: '零基础友好',
    specialty: '现代跨界轻刺绣'
  },
  {
    id: 'loc-3',
    name: '广州大剧院 数字化针流艺术空间',
    category: 'digital',
    categoryLabel: '数字光影',
    lat: 23.1189,
    lng: 113.3214,
    x: 74,
    y: 52,
    distance: '4.1km',
    rating: 5.0,
    reviews: 215,
    address: '广州市天河区珠江新城珠江西路1号大剧院B1层',
    phone: '020-3839xxxx',
    hours: '10:00 - 22:00',
    master: '数字媒体艺术联合实验室',
    desc: '全息光影互动空间，利用实时压力传感器与交互式算法，将传统针法运动轨迹外化为极具视觉震撼的沉浸式3D粒子织物幕墙。',
    tag: '网红打卡',
    specialty: '全息针流互动投影'
  },
  {
    id: 'loc-4',
    name: '越秀中路 绣梦文化中心',
    category: 'master',
    categoryLabel: '大师工坊',
    lat: 23.1284,
    lng: 113.2845,
    x: 52,
    y: 32,
    distance: '1.8km',
    rating: 4.7,
    reviews: 64,
    address: '广州市越秀区东湖路39号文化大楼4F',
    phone: '020-8356xxxx',
    hours: '09:00 - 17:30',
    master: '张绣芳 (省级粤绣大师)',
    desc: '省级高标准非遗文化孵化场所，每逢周末开展非遗大师微沙龙与刺绣技法论坛。展厅陈列有长达六米的双面刺绣经典画作。',
    tag: '学术氛围',
    specialty: '经典双面异色绣'
  },
  {
    id: 'loc-5',
    name: '陈家祠东院 雅集文创阁',
    category: 'experience',
    categoryLabel: '互动体验',
    lat: 23.1258,
    lng: 113.2468,
    x: 38,
    y: 26,
    distance: '1.4km',
    rating: 4.6,
    reviews: 51,
    address: '广州市荔湾区陈家祠东侧厢房第一进',
    phone: '020-8139xxxx',
    hours: '08:30 - 17:30',
    master: '陈晓莹 (高校刺绣导师)',
    desc: '半开放式庭院雅集。可一边享用粤式经典罗汉果刺绣下午茶，一边亲自缝扎刺绣香囊，体验古人飞针走线的慢步调闲情。',
    tag: '茶歇体验',
    specialty: '草木染刺绣香囊'
  },
  {
    id: 'loc-6',
    name: '琶醍 丝潮非遗实验室',
    category: 'digital',
    categoryLabel: '数字光影',
    lat: 23.1042,
    lng: 113.3421,
    x: 82,
    y: 74,
    distance: '6.2km',
    rating: 4.9,
    reviews: 189,
    address: '广州市海珠区新港东路磨碟沙大街琶醍文化创意园A区',
    phone: '138-0292-xxxx',
    hours: '14:00 - 23:30',
    master: '国潮刺绣联合小组',
    desc: '地处琶醍啤酒江景文化园，聚集了大批年轻非遗设计师。将传统金银线绣与当下潮玩、滑板及棒球帽进行蒸汽波赛博朋克风大碰撞。',
    tag: '年轻国潮',
    specialty: '潮牌金银立线贴绣'
  }
];

export default function EmbroideryMapDetail({ onBack, onNavigate }: { onBack: () => void; onNavigate?: (path: string) => void }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedLoc, setSelectedLoc] = useState<WorkshopLocation>(MAP_LOCATIONS[0]);
  const [isListView, setIsListView] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const [navProgress, setNavProgress] = useState(0);

  // Filter locations based on search query and tab category
  const filteredLocations = MAP_LOCATIONS.filter(loc => {
    const matchesSearch = loc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          loc.master.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          loc.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || loc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Handle fake navigation simulation with state updates
  useEffect(() => {
    let intervalId: any;
    if (isNavigating) {
      setNavProgress(0);
      intervalId = setInterval(() => {
        setNavProgress(prev => {
          if (prev >= 100) {
            clearInterval(intervalId);
            setTimeout(() => {
              setIsNavigating(false);
            }, 800);
            return 100;
          }
          return prev + 5;
        });
      }, 100);
    }
    return () => clearInterval(intervalId);
  }, [isNavigating]);

  const handleStartNav = () => {
    setIsNavigating(true);
  };

  return (
    <div className="flex flex-col h-full bg-[#FFFBF9] relative overflow-hidden">
      {/* Header */}
      <header className="px-4 py-3 flex items-center justify-between sticky top-0 z-20 bg-[#FFFBF9]/95 backdrop-blur-md border-b border-[#FBEAD4]/50">
        <button onClick={onBack} className="p-1.5 -ml-1.5 text-lychee-red hover:bg-[#FFF5F3] active:scale-95 transition-all rounded-full flex items-center justify-center focus:outline-none">
          <ArrowLeft size={22} />
        </button>
        <div className="flex items-center gap-1.5">
          <Compass size={18} className="text-[#D14936] animate-pulse" />
          <h1 className="font-semibold text-[16px] text-on-surface">非遗绣坊数字地图</h1>
        </div>
        <button 
          onClick={() => setIsListView(!isListView)} 
          className="p-2 -mr-1 text-[#D14936] hover:bg-[#FFF5F3] rounded-full active:scale-95 transition-all focus:outline-none"
          title={isListView ? "切换地图视图" : "切换列表视图"}
        >
          {isListView ? <Map size={20} /> : <List size={20} />}
        </button>
      </header>

      {/* Sub Header Search and Categories */}
      <div className="px-4 py-2.5 bg-[#FFFBF9] z-10 border-b border-[#FBEAD4]/30 space-y-2.5">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-placeholder" />
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索大师、特色针法或绣坊地址..."
            className="w-full bg-[#FFFDFB] border border-[#FBEAD4] rounded-full pl-9.5 pr-4 py-2 text-[13px] text-on-surface focus:outline-none focus:border-[#D14936] transition-all"
          />
        </div>

        {/* Categories Tab Row */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5 -mx-4 px-4">
          <button 
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-all whitespace-nowrap focus:outline-none ${
              selectedCategory === 'all' 
                ? 'bg-[#D14936] text-white shadow-sm' 
                : 'bg-[#FFF5F3] text-text-secondary border border-[#FBEAD4]/50 hover:border-[#D14936]/40'
            }`}
          >
            全部绣坊 ({MAP_LOCATIONS.length})
          </button>
          <button 
            onClick={() => setSelectedCategory('master')}
            className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-all whitespace-nowrap focus:outline-none ${
              selectedCategory === 'master' 
                ? 'bg-[#D14936] text-white shadow-sm' 
                : 'bg-[#FFF5F3] text-text-secondary border border-[#FBEAD4]/50 hover:border-[#D14936]/40'
            }`}
          >
            大师工坊
          </button>
          <button 
            onClick={() => setSelectedCategory('digital')}
            className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-all whitespace-nowrap focus:outline-none ${
              selectedCategory === 'digital' 
                ? 'bg-[#D14936] text-white shadow-sm' 
                : 'bg-[#FFF5F3] text-text-secondary border border-[#FBEAD4]/50 hover:border-[#D14936]/40'
            }`}
          >
            数字光影
          </button>
          <button 
            onClick={() => setSelectedCategory('experience')}
            className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-all whitespace-nowrap focus:outline-none ${
              selectedCategory === 'experience' 
                ? 'bg-[#D14936] text-white shadow-sm' 
                : 'bg-[#FFF5F3] text-text-secondary border border-[#FBEAD4]/50 hover:border-[#D14936]/40'
            }`}
          >
            互动体验
          </button>
        </div>
      </div>

      {/* Main View Area */}
      <div className="flex-1 relative bg-[#FFFBF8] flex flex-col min-h-0">
        
        {/* VIEW 1: MAP INTERACTIVE VIEW */}
        {!isListView ? (
          <div className="flex-1 relative min-h-0 overflow-hidden select-none">
            
            {/* Custom Styled Map Canvas Drawing */}
            <div className="absolute inset-0 bg-[#FDF5EE] overflow-hidden">
              
              {/* Subtle background thread grid patterns */}
              <div className="absolute inset-0" style={{ 
                backgroundImage: 'radial-gradient(#F3DCD1 1.5px, transparent 1.5px)', 
                backgroundSize: '24px 24px',
                opacity: 0.65
              }} />

              {/* River Line - stylized golden embroidery thread flowing through the map */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                {/* Simulated Pearl River Golden Thread Flow */}
                <path 
                  d="M -20,220 Q 150,180 200,260 T 420,290" 
                  fill="none" 
                  stroke="#E8CDB0" 
                  strokeWidth="10" 
                  strokeLinecap="round" 
                  opacity="0.3"
                />
                <path 
                  d="M -20,220 Q 150,180 200,260 T 420,290" 
                  fill="none" 
                  stroke="#D14936" 
                  strokeWidth="1.5" 
                  strokeDasharray="4 3" 
                  strokeLinecap="round" 
                  opacity="0.25"
                />

                {/* Sub branches representing embroidery lines */}
                <path 
                  d="M 120,-10 Q 140,110 32,180" 
                  fill="none" 
                  stroke="#F3DCD1" 
                  strokeWidth="3.5" 
                  strokeLinecap="round" 
                  opacity="0.5"
                />

                {/* Simulated Active Thread Navigation Route Path */}
                {isNavigating && (
                  <>
                    <path 
                      id="routing-path"
                      d={`M 15,150 Q 80,180 ${selectedLoc.x * 3.5},${selectedLoc.y * 3.5}`}
                      fill="none" 
                      stroke="#D14936" 
                      strokeWidth="2.5" 
                      strokeLinecap="round"
                      className="transition-all duration-300"
                    />
                    <path 
                      d={`M 15,150 Q 80,180 ${selectedLoc.x * 3.5},${selectedLoc.y * 3.5}`}
                      fill="none" 
                      stroke="#FFF7F2" 
                      strokeWidth="1" 
                      strokeDasharray="3 3"
                      strokeLinecap="round"
                    />
                  </>
                )}
              </svg>

              {/* Current User Position Indicator */}
              <div 
                className="absolute text-center z-10" 
                style={{ left: '15px', top: '150px' }}
              >
                <div className="relative flex items-center justify-center">
                  <span className="absolute animate-ping inline-flex h-6 w-6 rounded-full bg-blue-400 opacity-30"></span>
                  <div className="h-4 w-4 bg-blue-500 rounded-full border-2 border-white shadow-[0_2px_6px_rgba(0,0,0,0.15)] flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  </div>
                </div>
                <span className="text-[9.5px] font-bold text-blue-600 bg-white/90 border border-blue-100 px-1.5 py-0.5 rounded-md shadow-sm absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap">我的位置</span>
              </div>

              {/* Interactive map markers plotted dynamically */}
              {filteredLocations.map(loc => {
                const isSelected = selectedLoc.id === loc.id;
                return (
                  <button
                    key={loc.id}
                    onClick={() => {
                      setSelectedLoc(loc);
                      setIsNavigating(false); // reset navigation simulation
                    }}
                    style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-10 transition-all duration-300 focus:outline-none flex flex-col items-center group active:scale-90"
                  >
                    {/* Pulsing indicator when selected */}
                    {isSelected && (
                      <span className="absolute inline-flex h-9 w-9 rounded-full bg-[#D14936]/20 animate-ping"></span>
                    )}

                    {/* Highly polished needle/pin combination visual representing physical embroidery pin */}
                    <div className={`relative flex items-center justify-center transition-all ${
                      isSelected ? 'scale-110 -translate-y-1' : 'hover:scale-105'
                    }`}>
                      {/* Stylized local pin/point map marker */}
                      <div className={`rounded-full p-1.5 flex items-center justify-center shadow-md border transition-all ${
                        isSelected 
                          ? 'bg-[#D14936] text-white border-white' 
                          : 'bg-white text-[#D14936] border-[#FCD6C9]'
                      }`}>
                        {loc.category === 'master' ? (
                          <Star size={isSelected ? 16 : 14} className="fill-current" />
                        ) : loc.category === 'digital' ? (
                          <Sparkles size={isSelected ? 16 : 14} />
                        ) : (
                          <MapPin size={isSelected ? 16 : 14} />
                        )}
                      </div>

                      {/* Small needle pointer stick line under marker */}
                      <div className={`w-0.5 h-3 mx-auto transition-colors ${
                        isSelected ? 'bg-[#D14936]' : 'bg-gray-400'
                      }`} />
                    </div>

                    {/* Mini tooltip title label above */}
                    <div className={`absolute -top-7 px-2 py-0.5 bg-white/90 backdrop-blur-sm border rounded shadow-sm text-[10px] font-bold transition-all whitespace-nowrap ${
                      isSelected ? 'text-[#D14936] border-[#D14936] scale-100 opacity-100 z-10' : 'text-text-secondary border-[#FBEAD4] opacity-80 scale-95 group-hover:opacity-100'
                    }`}>
                      {loc.name.split(' ')[0]}
                    </div>
                  </button>
                );
              })}

              {/* Instruction banner */}
              <div className="absolute top-3 left-4 right-4 bg-[#FFF]/85 backdrop-blur-sm px-3.5 py-2.5 rounded-xl border border-[#FBEAD4] shadow-sm flex items-center justify-between pointer-events-none">
                <span className="text-[12px] text-on-surface font-medium">在地图中有 <strong className="text-[#D14936]">{filteredLocations.length}</strong> 处非遗开放空间</span>
                <span className="text-[10px] bg-[#FFF5F3] text-[#D14936] px-1.5 py-0.5 rounded-md font-bold">点击坐标交互</span>
              </div>
            </div>

            {/* Slider/Panel Bottom Sheet: selected item details overlay */}
            <AnimatePresence mode="wait">
              {selectedLoc && (
                <motion.div 
                  initial={{ y: 80, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 80, opacity: 0 }}
                  transition={{ type: 'spring', damping: 20, stiffness: 220 }}
                  className="absolute bottom-4 left-3 right-3 bg-white rounded-2xl border border-[#FBEAD4]/80 shadow-[0_4px_24px_rgba(180,100,50,0.08)] overflow-hidden z-20 flex flex-col"
                >
                  {/* Top drag notch visual style */}
                  <div className="w-8 h-1 bg-gray-200 rounded-full mx-auto mt-2.5"></div>

                  <div className="p-4 space-y-3">
                    {/* Header bar of specific location */}
                    <div className="flex items-start justify-between">
                      <div className="space-y-1 max-w-[70%]">
                        <div className="flex items-center gap-1.5">
                          <span className={`text-[9.5px] font-bold px-1.5 py-0.5 rounded-md ${
                            selectedLoc.category === 'master' 
                              ? 'bg-red-50 text-[#D14936] border border-red-100' 
                              : selectedLoc.category === 'digital' 
                                ? 'bg-purple-50 text-purple-600 border border-purple-100' 
                                : 'bg-orange-50 text-amber-600 border border-amber-100'
                          }`}>
                            {selectedLoc.categoryLabel}
                          </span>
                          <span className="text-[10px] text-text-placeholder font-mono flex items-center gap-0.5">
                            <Star size={10} className="fill-amber-400 text-amber-400" />
                            <strong>{selectedLoc.rating}分</strong> ({selectedLoc.reviews}人推荐)
                          </span>
                        </div>
                        <h3 className="text-[15px] font-bold text-on-surface tracking-wide leading-snug">{selectedLoc.name}</h3>
                      </div>
                      <div className="text-right flex flex-col items-end">
                        <span className="text-[#D14936] text-[13px] font-bold font-mono">{selectedLoc.distance}</span>
                        <span className="text-[9px] text-text-placeholder">距您当前</span>
                      </div>
                    </div>

                    {/* Body text info */}
                    <p className="text-[12px] text-text-secondary leading-relaxed line-clamp-2 bg-[#FFFDFB] p-2.5 rounded-xl border border-dotted border-[#FCD6C9]/40">
                      {selectedLoc.desc}
                    </p>

                    {/* Split line metadata details */}
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 pt-1 text-[11px] text-text-secondary">
                      <div className="flex items-center gap-1.5 truncate">
                        <span className="font-bold text-on-surface font-sans">导师:</span>
                        <span className="truncate">{selectedLoc.master.split(' ')[0]}</span>
                      </div>
                      <div className="flex items-center gap-1.5 truncate">
                        <span className="font-bold text-on-surface">技艺:</span>
                        <span className="truncate text-[#D14936]">{selectedLoc.specialty}</span>
                      </div>
                      <div className="flex items-center gap-1.5 col-span-2 truncate">
                        <MapPin size={11} className="text-[#D14936] flex-shrink-0" />
                        <span className="truncate">{selectedLoc.address}</span>
                      </div>
                    </div>

                    {/* Bottom active actions */}
                    <div className="grid grid-cols-3 gap-2.5 pt-2.5 border-t border-[#FCD6C9]/35">
                      <a 
                        href={`tel:${selectedLoc.phone}`}
                        className="bg-[#FFF5F3] hover:bg-[#FFF0EB] border border-[#FBEAD4] text-[#D14936] rounded-xl py-2.5 flex items-center justify-center gap-1.5 focus:outline-none active:scale-95 transition-all text-[12px] font-semibold"
                      >
                        <Phone size={13} />
                        <span>联系咨询</span>
                      </a>
                      
                      <button 
                        onClick={handleStartNav}
                        className={`col-span-2 rounded-xl py-2.5 flex items-center justify-center gap-1.5 focus:outline-none active:scale-95 transition-all text-[12px] font-semibold select-none ${
                          isNavigating 
                            ? 'bg-green-500 text-white shadow-md' 
                            : 'bg-[#D14936] hover:bg-[#BF3E2C] text-white shadow-[0_2px_8px_rgba(209,73,54,0.15)]'
                        }`}
                      >
                        <Navigation size={13} className={isNavigating ? "animate-bounce" : ""} />
                        <span>
                          {isNavigating 
                            ? `正在指引中 ${navProgress}%...` 
                            : '以线筑路 · 开始导航'
                          }
                        </span>
                      </button>
                    </div>

                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        ) : (
          
          /* VIEW 2: MAP ITEMS SCROLLABLE LIST VIEW */
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 no-scrollbar pb-24">
            {filteredLocations.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center text-text-placeholder">
                <Compass size={40} className="stroke-[1.5] mb-2" />
                <p className="text-[13px] font-medium">未搜索到匹配的非遗绣坊</p>
                <button 
                  onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }} 
                  className="mt-3 text-[#D14936] text-[12px] underline font-bold focus:outline-none"
                >
                  重置筛选条件
                </button>
              </div>
            ) : (
              filteredLocations.map(loc => (
                <div 
                  key={loc.id}
                  onClick={() => {
                    setSelectedLoc(loc);
                    setIsListView(false);
                  }}
                  className="bg-white rounded-2xl border border-border-default/60 p-4 shadow-[0_2px_12px_rgba(180,100,50,0.03)] hover:border-[#D14936]/40 cursor-pointer active:scale-[0.99] transition-all flex flex-col gap-3 group"
                >
                  <div className="flex justify-between items-start">
                    <div className="space-y-1 max-w-[80%]">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md ${
                          loc.category === 'master' 
                            ? 'bg-red-50 text-[#D14936] border border-red-100' 
                            : loc.category === 'digital' 
                              ? 'bg-purple-50 text-purple-600 border border-purple-100' 
                              : 'bg-orange-50 text-amber-600 border border-amber-100'
                        }`}>
                          {loc.categoryLabel}
                        </span>
                        <span className="text-[9.5px] bg-[#FFF5F3] text-[#D14936] px-1.5 py-0.5 rounded font-bold">
                          {loc.tag}
                        </span>
                        <span className="text-[10px] text-text-placeholder font-mono flex items-center gap-0.5">
                          <Star size={10} className="fill-amber-400 text-amber-400" />
                          <strong>{loc.rating}</strong> ({loc.reviews}评)
                        </span>
                      </div>
                      <h3 className="text-[14.5px] font-bold text-on-surface group-hover:text-[#D14936] transition-colors pt-0.5">{loc.name}</h3>
                    </div>
                    <div className="text-right">
                      <span className="text-[#D14936] text-[13px] font-bold font-mono">{loc.distance}</span>
                      <p className="text-[9px] text-text-placeholder">距离</p>
                    </div>
                  </div>

                  <p className="text-[12px] text-text-secondary leading-relaxed line-clamp-2">
                    {loc.desc}
                  </p>

                  <div className="pt-2 border-t border-gray-50 flex items-center justify-between text-[11px] text-text-secondary">
                    <span className="flex items-center gap-1 truncate max-w-[70%]">
                      <MapPin size={11} className="text-[#D14936] flex-shrink-0" />
                      <span className="truncate">{loc.address}</span>
                    </span>
                    <span className="text-[#D14936] font-semibold flex items-center gap-0.5">
                      <span>查阅位置</span>
                      <ChevronRight size={12} />
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

      </div>
    </div>
  );
}
