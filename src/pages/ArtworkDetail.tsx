import { useState } from 'react';
import { ArrowLeft, Heart, MessageSquare, Share2, Eye, Layers, Flame, Quote, X, Copy, QrCode, Phone, MessageCircle, Compass, CalendarCheck } from 'lucide-react';

const ARTWORK_DATA: Record<string, any> = {
  '1': {
    title: '夏日荔韵',
    category: '生动写实 - 岭南佳果',
    likes: 120,
    comments: 32,
    views: '2.4k',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLxXzOWdep1J7ZWrrxGD3VE-Ewdwp7uHVM29OCKshLdbCvzi4gXy6sKxLTjhs4yGKg2iUpGajQkYPjp5cLVZDVrHfee3CV4ktqWf_jA4R-huFVtWWz6MPzCzMjmC5Aq0IkGu_dMIT6LqtI9ayBFPs7UDVT9Q8FNAHwoldkt9BfRmz2YI4qhKcv652cbJ-F-Y3uJM-CYUZ1hAmFNV6AY2wDhg87stzvWR5RksGZgZ3VZwk6-6lK0cgFVPYejoU_c3fYUP9MNDCgc74s',
    technique: '点翠法',
    material: '天然桑蚕丝',
    review: '色彩鲜明，荔枝的质感表现得淋漓尽致，富有岭南水乡的生机与活力。细节处的虚实处理使得果实晶莹剔透。',
    story: '灵感源于岭南盛夏时节的荔枝林，作者为了还原荔枝的颗粒质感，创新性地组合了点翠与平针，以丝线的自然光泽表现荔枝饱满的生命力。'
  },
  '2': {
    title: '金枝玉叶',
    category: '广绣传统题材 - 凤凰牡丹',
    likes: 85,
    comments: 15,
    views: '1.1k',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWLHEpmW767sHHi2-tLgsyCItbsV20gSFWHH36O-Ex2v5V_NuIZfmpGWgAcVkx4MVvemx6F4l3Silum4S4dk4ex6hGWdSZInaKw2fTLQa87TaaTlzEjs5mjYNllgDQZaq-h0Y2rb4_k3lb79Qno9Bu9tbpNgn3h10Zdw6yksHOv1_GGTnDlZUtQ5dWtqIXLO9RrRXSZQiz61cvt1rZxJSvoSiU_UpZiKXUSdKSTyjSfu7dQTBgSG-ueXedAMZZfXFr-IC-DVIrdPnD',
    technique: '层叠绣法',
    material: '纯天然蚕丝',
    review: '“金线的过渡行云流水，完美捕捉了凤凰的灵动与高贵。这是广绣匠心精神的最好见证。”',
    story: '这件杰作运用了广绣特有的‘绒针’技法，营造出立体灵动的视觉效果，使凤凰栩栩如生。每一根羽毛都凝聚了超过1000针的精细勾勒，丝线粗细变化万千。'
  }
};

export default function ArtworkDetail({ artworkId, onBack, onNavigate }: { artworkId: string, onBack: () => void, onNavigate?: (path: string) => void }) {
  const data = ARTWORK_DATA[artworkId] || ARTWORK_DATA['2'];
  const [showShare, setShowShare] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const handleCopyLink = () => {
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="flex flex-col h-full bg-[#FAFAFA] relative overflow-hidden">
      {/* Top Bar - Transparent overlay */}
      <header className="px-4 py-3 flex justify-between items-center absolute top-0 w-full z-10 bg-gradient-to-b from-black/40 to-transparent">
        <button onClick={onBack} className="p-1 -ml-1 text-white active:opacity-80 drop-shadow-md">
          <ArrowLeft size={24} />
        </button>
        <h1 className="font-semibold text-[17px] text-white drop-shadow-md letter-spacing-1">和·拍</h1>
        <div className="w-8 h-8 rounded-full overflow-hidden border border-white/50">
           <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKhzGRPdTYSZgVNY8qd4sJ-T8K4mQy3nxKw7b5NoG-1yvwEDx-cLWfNAHJboSSpcJbFap9gqxlyHRdPCjYmrVHiIIY7lRhCcj26o37JaLfRJtWcdsimNSQsq2vpwhtj_zw5cm_gctuMR4g62OmIaLosc_ShLTWttKjy0NqU60gSV_v-D5AawkOa4sgNmDc3ru7JM71f8sIAaD7GU5C9pPcujqWwF3xgiPYNUtWUrlXVJQzEWX-MqQUZ1O3wRTjxr-1Z38g3nhDM2gH" alt="Avatar" className="w-full h-full object-cover" />
        </div>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar pb-6 relative">
        {/* Cover Image */}
        <div 
          className="h-[360px] w-full bg-black relative cursor-pointer select-none transition-all duration-150 active:scale-[0.98] hover:brightness-95"
          onClick={() => setIsLightboxOpen(true)}
        >
          <img src={data.image} alt={data.title} className="w-full h-full object-cover opacity-90" />
        </div>

        {/* Content Container overlapping the image slightly */}
        <div className="relative -mt-6 bg-[#FAFAFA] rounded-t-2xl z-10 p-5 space-y-6">
          
          {/* Header Info */}
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(0,0,0,0.03)] p-5 border border-border-default/50 -mt-10 relative">
             <div className="flex justify-between items-start mb-2">
                 <h2 className="text-[20px] font-bold text-on-surface">{data.title}</h2>
                 <button className="text-lychee-red p-1 -mr-1">
                     <Heart size={22} />
                 </button>
             </div>
             <p className="text-[14px] text-on-surface-variant mb-4">{data.category}</p>
             
             <div className="flex items-center gap-6 text-[13px] text-text-secondary">
                 <div className="flex items-center gap-1.5"><Heart size={16} /> {data.likes} 点赞</div>
                 <div 
                    id="artwork-comments-stat-button"
                    onClick={() => onNavigate?.(`artwork-comments-${artworkId}`)}
                    className="flex items-center gap-1.5 cursor-pointer hover:text-[#D14936] active:scale-95 transition-all text-text-secondary"
                 >
                    <MessageSquare size={16} /> {data.comments} 评论
                 </div>
                 <div className="flex items-center gap-1.5"><Eye size={16} /> {data.views} 浏览</div>
             </div>
          </div>

          {/* Technique Grid */}
          <div className="grid grid-cols-2 gap-3">
             <div className="bg-[#FFFDF7] rounded-xl p-4 border border-[#F6E9C9]">
                 <Layers size={20} className="text-[#C49B45] mb-2" />
                 <p className="text-[12px] text-[#C49B45] mb-1">核心技法</p>
                 <p className="text-[15px] font-medium text-on-surface">{data.technique}</p>
             </div>
             <div className="bg-[#FFF9F9] rounded-xl p-4 border border-[#FDEAE9]">
                 <Flame size={20} className="text-lychee-red mb-2" />
                 <p className="text-[12px] text-lychee-red mb-1">丝线材质</p>
                 <p className="text-[15px] font-medium text-on-surface">{data.material}</p>
             </div>
          </div>

          {/* Master Review */}
          <div>
            <h3 className="font-bold text-[16px] text-on-surface mb-3 flex items-center gap-2">
              <span className="w-1 h-4 bg-lychee-red rounded-sm"></span> 大师点评
            </h3>
            <div className="bg-white rounded-xl shadow-sm border border-border-default relative overflow-hidden flex">
                <div className="w-1 bg-silk-gold absolute left-0 top-0 bottom-0"></div>
                <div className="p-4 pl-5 relative z-10 w-full">
                   <div className="absolute top-2 right-2 text-surface-container opacity-50">
                       <Quote size={60} className="fill-current rotate-180" />
                   </div>
                   <div className="flex items-center gap-3 mb-3 relative z-10">
                       <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlAaqPcAJoW-2MogaMMO43yC8tSO7Eo9ZblcYIr7IDe_qobDjaSy0fWw6pD7AEIA8yqrKHODaT5-qN3h9ItM2QIPknkZBJZKe-aq7cBnrJ9SdqIHXvfUNe_KOOlfTveW7dok9SjDZbMgOX0Gu-WMqbwRI2RyOQxopMkeORnaV9m273OudjUcazk4DfVUq3dWTd6_bqaeH1TK1M9p6bidG69TicsCNlaDRMT5VSc-_GhQcIBiZdu5X5B--h9WeX2men2lwk64JTgtMy" className="w-10 h-10 rounded-full object-cover ring-2 ring-silk-gold/20" alt="Master" />
                       <div>
                           <p className="text-[14px] font-bold text-on-surface">张秋水</p>
                           <p className="text-[12px] text-text-secondary">非物质文化遗产传承人</p>
                       </div>
                   </div>
                   <p className="text-[14px] text-on-surface-variant font-medium leading-relaxed italic relative z-10">
                     {data.review}
                   </p>
                </div>
            </div>
          </div>

          {/* Art Story */}
          <div>
            <h3 className="font-bold text-[16px] text-on-surface mb-3 flex items-center gap-2">
              <span className="w-1 h-4 bg-lychee-red rounded-sm"></span> 艺术故事
            </h3>
            <p className="text-[14px] text-on-surface-variant leading-relaxed mb-4">
              {data.story}
            </p>
          </div>

        </div>
      </main>

      {/* Bottom Action Bar */}
      <div className="bg-white border-t border-border-default px-4 pt-4 pb-safe shadow-[0_-8px_24px_rgba(0,0,0,0.04)] flex items-center gap-3 mt-auto flex-shrink-0 relative z-20">
        <button 
          onClick={() => setShowShare(true)}
          className="flex items-center justify-center p-3 rounded-xl border border-border-default text-text-secondary active:bg-surface-container bg-white w-12 flex-shrink-0"
        >
           <Share2 size={20} />
        </button>
        <button 
          onClick={() => setShowContact(true)}
          className="flex-1 flex items-center justify-center gap-2 bg-[#D14936] text-white py-3.5 rounded-xl text-[15px] font-medium active:opacity-90 shadow-sm"
        >
           <MessageSquare size={18} /> 联系匠人
        </button>
      </div>

      {/* Modals & Backdrops */}
      {/* 1. Share Modal Slide-up */}
      {showShare && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 transition-opacity duration-300">
          {/* Backdrop Clicker */}
          <div className="absolute inset-0" onClick={() => setShowShare(false)} />
          
          <div className="w-full bg-[#FFFBF9] rounded-t-[20px] shadow-[0_-8px_32px_rgba(0,0,0,0.15)] z-10 border-t border-[#FBEAD4] relative animate-in slide-in-from-bottom duration-300 p-5 space-y-5">
            <div className="flex justify-between items-center pb-2 border-b border-[#F5DFCD]/40">
              <h3 className="text-[16px] font-bold text-on-surface flex items-center gap-2">
                <span className="w-1 h-4 bg-[#D14936] rounded-sm"></span> 分享传承之美
              </h3>
              <button 
                onClick={() => setShowShare(false)}
                className="p-1 rounded-full bg-surface-container text-text-secondary active:scale-90 transition-transform"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-4 gap-4 py-2">
              <button className="flex flex-col items-center gap-2 group active:opacity-85">
                <div className="w-12 h-12 rounded-2xl bg-white border border-[#FBEAD4] flex items-center justify-center shadow-sm text-emerald-600 transition-colors group-hover:bg-[#F3FAF6]">
                  <MessageCircle size={22} className="fill-emerald-500/10" />
                </div>
                <span className="text-xs text-on-surface-variant font-medium">微信好友</span>
              </button>
              
              <button className="flex flex-col items-center gap-2 group active:opacity-85">
                <div className="w-12 h-12 rounded-2xl bg-white border border-[#FBEAD4] flex items-center justify-center shadow-sm text-[#C49B45] transition-colors group-hover:bg-[#FFFDF7]">
                  <Compass size={22} />
                </div>
                <span className="text-xs text-on-surface-variant font-medium">朋友圈</span>
              </button>

              <button 
                onClick={handleCopyLink}
                className="flex flex-col items-center gap-2 group active:opacity-85 relative"
              >
                <div className="w-12 h-12 rounded-2xl bg-white border border-[#FBEAD4] flex items-center justify-center shadow-sm text-[#D14936] transition-colors group-hover:bg-[#FFF5F3]">
                  <Copy size={20} />
                </div>
                <span className="text-xs text-on-surface-variant font-medium">
                  {copiedLink ? '已复制✓' : '复制链接'}
                </span>
              </button>

              <button className="flex flex-col items-center gap-2 group active:opacity-85">
                <div className="w-12 h-12 rounded-2xl bg-white border border-[#FBEAD4] flex items-center justify-center shadow-sm text-blue-600 transition-colors group-hover:bg-blue-50">
                  <QrCode size={20} />
                </div>
                <span className="text-xs text-on-surface-variant font-medium">生成海报</span>
              </button>
            </div>

            <div className="bg-[#FFF8F0] rounded-xl p-3 border border-[#FDF2E2] flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 bg-white">
                <img src={data.image} alt={data.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-on-surface truncate">{data.title}</p>
                <p className="text-[10.5px] text-text-secondary truncate mt-0.5">我在使用【和·拍】品味国家非遗广绣的传统之韵</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Contact Modal Slide-up */}
      {showContact && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 transition-opacity duration-300">
          {/* Backdrop Clicker */}
          <div className="absolute inset-0" onClick={() => setShowContact(false)} />
          
          <div className="w-full bg-[#FFFBF9] rounded-t-[20px] shadow-[0_-8px_32px_rgba(0,0,0,0.15)] z-10 border-t border-[#FBEAD4] relative animate-in slide-in-from-bottom duration-300 p-5 space-y-5">
            <div className="flex justify-between items-center pb-2 border-b border-[#F5DFCD]/40">
              <h3 className="text-[16px] font-bold text-on-surface flex items-center gap-2">
                <span className="w-1 h-4 bg-[#D14936] rounded-sm"></span> 承办及民艺工舍
              </h3>
              <button 
                onClick={() => setShowContact(false)}
                className="p-1 rounded-full bg-surface-container text-text-secondary active:scale-90 transition-transform"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-3">
              {/* Option 1: Live WeChat/App Chat */}
              <button 
                onClick={() => {
                  setShowContact(false);
                  onNavigate?.('chat');
                }}
                className="w-full bg-white border border-[#FBEAD4] p-3.5 rounded-xl flex items-center gap-3 text-left hover:bg-[#FFF8F0] active:scale-[0.99] transition-all shadow-sm"
              >
                <div className="p-2.5 bg-[#FFF5F3] rounded-lg text-[#D14936]">
                  <MessageCircle size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-on-surface">对话广绣传承顾问</p>
                  <p className="text-[11px] text-text-secondary mt-0.5">探讨高级定制、绣线配色及课程问题</p>
                </div>
                <span className="text-xs font-bold text-[#D14936] bg-[#FFF5F3] px-2 py-1 rounded-lg">极速聊</span>
              </button>

              {/* Option 2: Live Workshop Booking */}
              <button 
                onClick={() => {
                  setShowContact(false);
                  onNavigate?.('home'); // Direct way to explore experiences
                }}
                className="w-full bg-white border border-[#FBEAD4] p-3.5 rounded-xl flex items-center gap-3 text-left hover:bg-[#FFF8F0] active:scale-[0.99] transition-all shadow-sm"
              >
                <div className="p-2.5 bg-[#FFFDF7] rounded-lg text-[#C49B45]">
                  <CalendarCheck size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-on-surface">名家线下见习预约</p>
                  <p className="text-[11px] text-text-secondary mt-0.5">前往广东海珠民艺坊亲睹匠人飞针</p>
                </div>
                <span className="text-xs font-bold text-[#C49B45] bg-[#FFFDF7] px-2 py-1 rounded-lg">约体验</span>
              </button>

              {/* Option 3: Phone Direct */}
              <a 
                href="tel:400-888-9999"
                className="w-full bg-white border border-[#FBEAD4] p-3.5 rounded-xl flex items-center gap-3 text-left hover:bg-[#FFF8F0] active:scale-[0.99] transition-all shadow-sm block"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-sky-50 rounded-lg text-sky-600">
                    <Phone size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-on-surface">专线电话：400-888-9999</p>
                    <p className="text-[11px] text-text-secondary mt-0.5">刺绣爱好者直达，客服专业接听</p>
                  </div>
                </div>
              </a>
            </div>

            <p className="text-[10px] text-text-placeholder text-center leading-relaxed font-normal">
              大师工作坊一般于每日九时至十八时在线。
            </p>
          </div>
        </div>
      )}

      {/* Immersive Image Lightbox Preview Modal */}
      {isLightboxOpen && (
        <div 
          className="fixed inset-0 bg-black/95 z-[999] flex flex-col justify-between items-center py-12 px-4 animate-in fade-in duration-200 select-none animate-duration-150"
          onClick={() => setIsLightboxOpen(false)}
        >
          {/* Lightbox Head */}
          <div className="w-full flex justify-between items-center text-white/90 max-w-md px-2 z-10">
            <span className="text-xs font-semibold tracking-widest text-[#B5935A]">精选图片预览</span>
            <button 
              className="p-2 -mr-2 text-white hover:text-gray-300 transition-colors focus:outline-none bg-black/30 rounded-full"
              onClick={() => setIsLightboxOpen(false)}
            >
              <ArrowLeft size={24} />
            </button>
          </div>

          {/* Lightbox Body */}
          <div className="flex-1 flex items-center justify-center max-w-md w-full my-4 relative">
            <img 
              src={data.image} 
              alt={data.title} 
              className="max-h-[65vh] max-w-full object-contain rounded-lg shadow-2xl transition-transform animate-in zoom-in-95 duration-200"
              onClick={(e) => e.stopPropagation()} 
            />
          </div>

          {/* Lightbox Footer Caption */}
          <div className="w-full max-w-md bg-black/50 backdrop-blur-md p-5 rounded-2xl border border-white/10 text-center shadow-lg" onClick={(e) => e.stopPropagation()}>
            <h4 className="text-white font-bold text-[16px] mb-1">{data.title}</h4>
            <p className="text-[#B5935A] text-xs font-medium">设计：和·拍经典非遗广绣手工画作</p>
          </div>
        </div>
      )}

    </div>
  );
}
