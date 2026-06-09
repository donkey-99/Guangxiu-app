import React, { useState } from 'react';
import { 
  Plus, Search, Heart, MessageSquare, MapPin, Share2, Eye, Sparkles, 
  X, Check, Send, Award, Compass, Camera, Palette, SlidersHorizontal, ArrowLeft, Layers, Flame, BookOpen 
} from 'lucide-react';
import { MOCK_DATA } from '../data';
import phoenixImg from '../assets/images/phoenix_embroidery_art_1780473396172.png';
import peonyImg from '../assets/images/peony_fan_embroidery_1780473413823.png';
import digitalArtImg from '../assets/images/digital_embroidery_art_1780471766957.png';
import traditionalSalonImg from '../assets/images/traditional_saloon_experience_1780471834090.png';

interface ArtworkShare {
  id: string;
  title: string;
  image: string;
  author: {
    name: string;
    avatar: string;
    badge: string;
  };
  likes: number;
  comments: number;
  location: string;
  story: string;
  technique: string;
  material: string;
  aspect: string; // for waterfall styling
  commentsList: Array<{user: string; avatar: string; content: string; time: string}>;
}

const INITIAL_SHARE_DATA: ArtworkShare[] = [
  {
    id: 'share-1',
    title: '百鸟朝凤 · 极细金银双面绣',
    image: phoenixImg,
    author: {
      name: '梅华仙子',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlAaqPcAJoW-2MogaMMO43yC8tSO7Eo9ZblcYIr7IDe_qobDjaSy0fWw6pD7AEIA8yqrKHODaT5-qN3h9ItM2QIPknkZBJZKe-aq7cBnrJ9SdqIHXvfUNe_KOOlfTveW7dok9SjDZbMgOX0Gu-WMqbwRI2RyOQxopMkeORnaV9m273OudjUcazk4DfVUq3dWTd6_bqaeH1TK1M9p6bidG69TicsCNlaDRMT5VSc-_GhQcIBiZdu5X5B--h9WeX2men2lwk64JTgtMy',
      badge: '粤绣工艺大师'
    },
    likes: 312,
    comments: 3,
    location: '陈家祠 · 广绣大师技艺交流会',
    story: '此件作品创作耗时九月。为了让百鸟的神韵栩栩如生，我将桑蚕丝线劈细为四十六分之一进行挑缝，并大面积融合潮花拧拉工艺，呈现出日光映照下凤凰展翅的金光璀璨。',
    technique: '特制金丝劈理套针',
    material: '高级真丝桑蚕线、24K黄金盘丝',
    aspect: 'aspect-[3/4]',
    commentsList: [
      { user: '荔湾小刺客', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKhzGRPdTYSZgVNY8qd4sJ-T8K4mQy3nxKw7b5NoG-1yvwEDx-cLWfNAHJboSSpcJbFap9gqxlyHRdPCjYmrVHiIIY7lRhCcj26o37JaLfRJtWcdsimNSQsq2vpwhtj_zw5cm_gctuMR4g62OmIaLosc_ShLTWttKjy0NqU60gSV_v-D5AawkOa4sgNmDc3ru7JM71f8sIAaD7GU5C9pPcujqWwF3xgiPYNUtWUrlXVJQzEWX-MqQUZ1O3wRTjxr-1Z38g3nhDM2gH', content: '简直是鬼斧神工！金线劈成这么细，太震撼了。', time: '1小时前' },
      { user: '秋水大师粉丝', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlAaqPcAJoW-2MogaMMO43yC8tSO7Eo9ZblcYIr7IDe_qobDjaSy0fWw6pD7AEIA8yqrKHODaT5-qN3h9ItM2QIPknkZBJZKe-aq7cBnrJ9SdqIHXvfUNe_KOOlfTveW7dok9SjDZbMgOX0Gu-WMqbwRI2RyOQxopMkeORnaV9m273OudjUcazk4DfVUq3dWTd6_bqaeH1TK1M9p6bidG69TicsCNlaDRMT5VSc-_GhQcIBiZdu5X5B--h9WeX2men2lwk64JTgtMy', content: '我有幸线下观赏过这幅实物，丝线表面的流光如同水波荡漾。', time: '5小时前' },
      { user: '东方织梦', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnW68K74XN28QvE3ZpH8W9F-p11T5l8oP9sEwQK8H9v6u1R8O4Q1sI0M2D1D7zK9T1Q3c91Yx2e', content: '这是真正的国宝级艺术。', time: '1天前' }
    ]
  },
  {
    id: 'share-2',
    title: '晴艳牡丹 · 纯手作天然真丝绣扇',
    image: peonyImg,
    author: {
      name: '不舍昼夜的绣花针',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnW68K74XN28QvE3ZpH8W9F-p11T5l8oP9sEwQK8H9v6u1R8O4Q1sI0M2D1D7zK9T1Q3c91Yx2e',
      badge: '青年民艺师'
    },
    likes: 184,
    comments: 2,
    location: '沙面非遗馆 · 时尚新国风交流会',
    story: '在沙面文化馆的非遗分享沙龙中，我偶然得见老师行云流水般的绣法，备受启发。这柄真丝团扇在传统平绣和撒线的基础上做了一点几何偏心解构，特别适合搭配汉服穿着。',
    technique: '双面三色晕过渡绣',
    material: '熟丝制宋代古雅团扇、紫檀木手柄',
    aspect: 'aspect-[3/4]',
    commentsList: [
      { user: '汉服出行日记', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKhzGRPdTYSZgVNY8qd4sJ-T8K4mQy3nxKw7b5NoG-1yvwEDx-cLWfNAHJboSSpcJbFap9gqxlyHRdPCjYmrVHiIIY7lRhCcj26o37JaLfRJtWcdsimNSQsq2vpwhtj_zw5cm_gctuMR4g62OmIaLosc_ShLTWttKjy0NqU60gSV_v-D5AawkOa4sgNmDc3ru7JM71f8sIAaD7GU5C9pPcujqWwF3xgiPYNUtWUrlXVJQzEWX-MqQUZ1O3wRTjxr-1Z38g3nhDM2gH', content: '太雅致了！牡丹花瓣上的柔光变化过渡极其自然！', time: '2小时前' },
      { user: '小楼听雨声', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnW68K74XN28QvE3ZpH8W9F-p11T5l8oP9sEwQK8H9v6u1R8O4Q1sI0M2D1D7zK9T1Q3c91Yx2e', content: '求定制！请问这个扇面有开售交互吗？', time: '1天前' }
    ]
  },
  {
    id: 'share-3',
    title: '数字光影刺绣 · 粒子织流',
    image: digitalArtImg,
    author: {
      name: '针尖赛博',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKhzGRPdTYSZgVNY8qd4sJ-T8K4mQy3nxKw7b5NoG-1yvwEDx-cLWfNAHJboSSpcJbFap9gqxlyHRdPCjYmrVHiIIY7lRhCcj26o37JaLfRJtWcdsimNSQsq2vpwhtj_zw5cm_gctuMR4g62OmIaLosc_ShLTWttKjy0NqU60gSV_v-D5AawkOa4sgNmDc3ru7JM71f8sIAaD7GU5C9pPcujqWwF3xgiPYNUtWUrlXVJQzEWX-MqQUZ1O3wRTjxr-1Z38g3nhDM2gH',
      badge: '数字媒体先锋'
    },
    likes: 256,
    comments: 2,
    location: '广州大剧院 · 数字化三维光影针流会展',
    story: '通过先进的红外肢体追踪系统，将观众踩击和手拂屏幕的运动轨迹，实时变换为粤绣“锁针”的编织粒子。以炫目迷幻的赛博像素形式演绎了国宝非遗刺绣的动态解构美学。',
    technique: '红外骨骼跟踪与粒子解重构',
    material: '数字光电子传感器、沉浸光雕算法',
    aspect: 'aspect-[1/1]',
    commentsList: [
      { user: '科幻爱好者', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKhzGRPdTYSZgVNY8qd4sJ-T8K4mQy3nxKw7b5NoG-1yvwEDx-cLWfNAHJboSSpcJbFap9gqxlyHRdPCjYmrVHiIIY7lRhCcj26o37JaLfRJtWcdsimNSQsq2vpwhtj_zw5cm_gctuMR4g62OmIaLosc_ShLTWttKjy0NqU60gSV_v-D5AawkOa4sgNmDc3ru7JM71f8sIAaD7GU5C9pPcujqWwF3xgiPYNUtWUrlXVJQzEWX-MqQUZ1O3wRTjxr-1Z38g3nhDM2gH', content: '这个设计太前卫了，完全突破了我对传统刺绣的陈旧刻板偏见！', time: '15分钟前' },
      { user: '广美小师妹', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnW68K74XN28QvE3ZpH8W9F-p11T5l8oP9sEwQK8H9v6u1R8O4Q1sI0M2D1D7zK9T1Q3c91Yx2e', content: '现场玩了很久，能够用手挥出盘针和双面异面，绝美。', time: '3小时前' }
    ]
  },
  {
    id: 'share-4',
    title: '古法草木染 · 锁针工艺手作香袋',
    image: traditionalSalonImg,
    author: {
      name: '荔湾小绣娘',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlAaqPcAJoW-2MogaMMO43yC8tSO7Eo9ZblcYIr7IDe_qobDjaSy0fWw6pD7AEIA8yqrKHODaT5-qN3h9ItM2QIPknkZBJZKe-aq7cBnrJ9SdqIHXvfUNe_KOOlfTveW7dok9SjDZbMgOX0Gu-WMqbwRI2RyOQxopMkeORnaV9m273OudjUcazk4DfVUq3dWTd6_bqaeH1TK1M9p6bidG69TicsCNlaDRMT5VSc-_GhQcIBiZdu5X5B--h9WeX2men2lwk64JTgtMy',
      badge: '非遗初级传承者'
    },
    likes: 95,
    comments: 1,
    location: '陈家祠东院 · 古法草木染沙龙会',
    story: '在古雅的陈家祠古典厢房里，就着罗汉果红茶的清香，我和绣友们用大青叶及板蓝根汁液浸泡染色底布。然后耐心穿引金红双股丝线，锁线缝制了这款平安小香包，内里塞满了沉香与陈皮。',
    technique: '双股平针锁绣针',
    material: '手织草木染粗土布、中草药名贵料',
    aspect: 'aspect-[3/4]',
    commentsList: [
      { user: '天然之粹', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnW68K74XN28QvE3ZpH8W9F-p11T5l8oP9sEwQK8H9v6u1R8O4Q1sI0M2D1D7zK9T1Q3c91Yx2e', content: '朴拙淡雅，草木染色很有时光的厚重积淀味道！', time: '10小时前' }
    ]
  }
];

export default function ShowcasePage({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const [shares, setShares] = useState<ArtworkShare[]>(INITIAL_SHARE_DATA);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedWork, setSelectedWork] = useState<ArtworkShare | null>(null);
  
  // Publishing forms modal controller
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newStory, setNewStory] = useState('');
  const [newTechnique, setNewTechnique] = useState('平针劈丝绣');
  const [newMaterial, setNewMaterial] = useState('高密真丝底缎、天然桑蚕丝线');
  const [selectedMeeting, setSelectedMeeting] = useState('陈家祠 · 广绣大师技艺交流会');
  const [selectedPosterTemplate, setSelectedPosterTemplate] = useState<string>(phoenixImg);

  // Success Toast alert simulation
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  
  // Detail page interactive comment input
  const [commentInput, setCommentInput] = useState('');

  // Handle post like
  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setShares(prevShares => 
      prevShares.map(item => 
        item.id === id ? { ...item, likes: item.likes + 1 } : item
      )
    );
    if (selectedWork && selectedWork.id === id) {
      setSelectedWork(prev => prev ? { ...prev, likes: prev.likes + 1 } : null);
    }
  };

  // Handle Detail page comment submit
  const handleAddComment = () => {
    if (!commentInput.trim() || !selectedWork) return;
    
    const newComment = {
      user: MOCK_DATA.user.name,
      avatar: MOCK_DATA.user.avatar,
      content: commentInput,
      time: '刚刚'
    };

    setShares(prevShares => 
      prevShares.map(item => 
        item.id === selectedWork.id 
          ? { 
              ...item, 
              comments: item.comments + 1,
              commentsList: [newComment, ...item.commentsList]
            } 
          : item
      )
    );

    setSelectedWork(prev => {
      if (!prev) return null;
      return {
        ...prev,
        comments: prev.comments + 1,
        commentsList: [newComment, ...prev.commentsList]
      };
    });

    setCommentInput('');
  };

  // Handle publish form submit
  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newStory.trim()) {
      alert('请完整填写作品标题和创作想法故事哦！🎨');
      return;
    }

    const createdPost: ArtworkShare = {
      id: `share-${Date.now()}`,
      title: newTitle,
      image: selectedPosterTemplate,
      author: {
        name: MOCK_DATA.user.name,
        avatar: MOCK_DATA.user.avatar,
        badge: '非遗分享会员'
      },
      likes: 1,
      comments: 0,
      location: selectedMeeting,
      story: newStory,
      technique: newTechnique,
      material: newMaterial,
      aspect: 'aspect-[3/4]',
      commentsList: []
    };

    setShares([createdPost, ...shares]);
    setShowPublishModal(false);
    
    // Trigger Beautiful Toast Alert
    setToastMessage('🎉 作品成功通过非遗网络同步发布到广场！');
    setTimeout(() => setToastMessage(null), 3800);

    // Reset fields
    setNewTitle('');
    setNewStory('');
    setNewTechnique('平针劈丝绣');
    setNewMaterial('高密真丝底缎、天然桑蚕丝线');
    setSelectedMeeting('陈家祠 · 广绣大师技艺交流会');
  };

  // Filter artworks on search pattern
  const filteredShares = shares.filter(item => {
    return (
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.author.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.technique.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  // Staggering columns for pure waterfall
  const leftCol = filteredShares.filter((_, i) => i % 2 === 0);
  const rightCol = filteredShares.filter((_, i) => i % 2 !== 0);

  return (
    <div className="flex flex-col h-full bg-[#FFFBF9] relative overflow-hidden">
      
      {/* Toast Alert Notification */}
      {toastMessage && (
        <div className="absolute top-4 left-4 right-4 z-50 bg-[#E3F9E9] border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="bg-emerald-500 text-white rounded-full p-1 flex items-center justify-center">
            <Check size={14} strokeWidth={3} />
          </div>
          <span className="text-[12.5px] font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Primary Header */}
      <header className="px-4 py-3.5 flex items-center justify-between sticky top-0 z-20 bg-[#FFFBF9]/95 backdrop-blur-md border-b border-[#FBEAD4]/50">
        <div className="flex items-center gap-1.5">
          <Palette size={20} className="text-[#D14936]" />
          <h1 className="font-bold text-[18px] text-on-surface tracking-wide">非遗作品广场</h1>
        </div>
      </header>

      {/* Sub header search bar */}
      <div className="px-4 py-2.5 bg-[#FFFBF9] z-10 border-b border-[#FBEAD4]/30">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-placeholder" />
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索作品、作者、发布定位、针法..."
            className="w-full bg-[#FFFDFB] border border-[#FBEAD4] rounded-full pl-9.5 pr-4 py-2 text-[13px] text-on-surface focus:outline-none focus:border-[#D14936] transition-all"
          />
        </div>
      </div>

      {/* Main Flow Grid */}
      <main className="flex-1 overflow-y-auto px-3.5 py-4 space-y-4 no-scrollbar pb-24 relative min-h-0">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-[#FFF4EB] to-[#FFF9F5] border border-dashed border-[#FCD6C9] rounded-2xl p-3.5 flex items-center justify-between shadow-[0_2px_8px_rgba(180,100,50,0.01)]">
          <div className="space-y-0.5">
            <h3 className="text-[12.5px] font-bold text-[#D14936] flex items-center gap-1">
              <Sparkles size={13} className="animate-spin-slow" />
              <span>刺绣云沙龙共享圈</span>
            </h3>
            <p className="text-[10px] text-text-secondary">发布线下参会时体验的针法作品，传递非遗指尖神韵。</p>
          </div>
          <span className="text-[10.5px] bg-[#D14936] text-white px-2 py-0.5 rounded-full font-mono font-bold">
            {shares.length}件
          </span>
        </div>

        {/* Empty list prompt */}
        {filteredShares.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center text-text-placeholder">
            <BookOpen size={44} className="stroke-[1.2] opacity-60 mb-2" />
            <p className="text-[13px] font-medium">无匹配的刺绣长卷分享</p>
            <button 
              onClick={() => setSearchQuery('')}
              className="mt-3 text-[#D14936] text-[12px] font-bold underline"
            >
              清空筛选条件
            </button>
          </div>
        ) : (
          /* Staggered double column layout representing Masonry / Waterfall cards */
          <div className="grid grid-cols-2 gap-3.5 items-start">
            
            {/* COLUMN 1 - LEFT */}
            <div className="flex flex-col gap-3.5">
              {leftCol.map((item) => (
                <div 
                  key={item.id}
                  onClick={() => setSelectedWork(item)}
                  className="bg-white rounded-2xl border border-border-default/60 shadow-[0_2px_12px_rgba(180,100,50,0.03)] overflow-hidden cursor-pointer hover:shadow-md active:scale-[0.98] transition-all duration-300 group flex flex-col"
                >
                  {/* Card Artwork Image Container */}
                  <div className={`relative ${item.aspect} w-full overflow-hidden bg-surface-dim`}>
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-outAll"
                    />
                    <div className="absolute top-2.5 left-2.5 bg-black/40 backdrop-blur-[2px] text-white text-[9px] px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
                      <MapPin size={9} className="text-white" />
                      <span className="truncate max-w-[80px]">{item.location.split(' ')[0]}</span>
                    </div>
                  </div>

                  {/* Card Content Footer */}
                  <div className="p-3 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-[13px] font-bold text-on-surface line-clamp-2 leading-tight group-hover:text-[#D14936] transition-colors">{item.title}</h3>
                      <p className="text-[10px] text-text-placeholder truncate mt-1">针法: {item.technique}</p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-gray-50 flex items-center justify-between">
                      {/* Author */}
                      <div className="flex items-center gap-1.5 min-w-0 max-w-[55%]">
                        <img 
                          src={item.author.avatar} 
                          alt={item.author.name}
                          className="w-5 h-5 rounded-full object-cover flex-shrink-0"
                        />
                        <span className="text-[10.5px] font-medium text-text-secondary truncate">{item.author.name}</span>
                      </div>

                      {/* Stat Counters */}
                      <div className="flex items-center gap-2 text-text-placeholder text-[11px] font-mono">
                        <button 
                          onClick={(e) => handleLike(item.id, e)}
                          className="flex items-center gap-0.5 hover:text-[#D14936] active:scale-90 transition-transform"
                          title="点赞量"
                        >
                          <Heart size={11.5} className="text-[#D14936]" />
                          <span>{item.likes}</span>
                        </button>
                        
                        <div className="flex items-center gap-0.5" title="评论量">
                          <MessageSquare size={11.5} />
                          <span>{item.comments}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* COLUMN 2 - RIGHT */}
            <div className="flex flex-col gap-3.5">
              {rightCol.map((item) => (
                <div 
                  key={item.id}
                  onClick={() => setSelectedWork(item)}
                  className="bg-white rounded-2xl border border-border-default/60 shadow-[0_2px_12px_rgba(180,100,50,0.03)] overflow-hidden cursor-pointer hover:shadow-md active:scale-[0.98] transition-all duration-300 group flex flex-col"
                >
                  <div className={`relative ${item.aspect} w-full overflow-hidden bg-surface-dim`}>
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute top-2.5 left-2.5 bg-black/40 backdrop-blur-[2px] text-white text-[9px] px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
                      <MapPin size={9} className="text-white" />
                      <span className="truncate max-w-[80px]">{item.location.split(' ')[0]}</span>
                    </div>
                  </div>

                  <div className="p-3 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-[13px] font-bold text-on-surface line-clamp-2 leading-tight group-hover:text-[#D14936] transition-colors">{item.title}</h3>
                      <p className="text-[10px] text-text-placeholder truncate mt-1">针法: {item.technique}</p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-gray-50 flex items-center justify-between">
                      {/* Author */}
                      <div className="flex items-center gap-1.5 min-w-0 max-w-[55%]">
                        <img 
                          src={item.author.avatar} 
                          alt={item.author.name}
                          className="w-5 h-5 rounded-full object-cover flex-shrink-0"
                        />
                        <span className="text-[10.5px] font-medium text-text-secondary truncate">{item.author.name}</span>
                      </div>

                      {/* Stat Counters */}
                      <div className="flex items-center gap-2 text-text-placeholder text-[11px] font-mono">
                        <button 
                          onClick={(e) => handleLike(item.id, e)}
                          className="flex items-center gap-0.5 hover:text-[#D14936] active:scale-90 transition-transform"
                          title="点赞量"
                        >
                          <Heart size={11.5} className="text-[#D14936]" />
                          <span>{item.likes}</span>
                        </button>
                        
                        <div className="flex items-center gap-0.5" title="评论量">
                          <MessageSquare size={11.5} />
                          <span>{item.comments}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}
      </main>

      {/* DETAILED SCREEN MODAL INTERFACE */}
      {selectedWork && (
        <div className="absolute inset-0 z-40 bg-white/95 backdrop-blur-md flex flex-col overflow-hidden animate-in fade-in duration-200">
          
          {/* Header Bar */}
          <header className="px-4 py-3 flex justify-between items-center bg-[#FFFBF9]/90 border-b border-[#FBEAD4]/50 z-10 sticky top-0">
            <button 
              onClick={() => setSelectedWork(null)}
              className="p-1.5 -ml-1 text-[#D14936] hover:bg-[#FFF5F3] active:scale-95 transition-all rounded-full flex items-center justify-center focus:outline-none"
            >
              <ArrowLeft size={22} />
            </button>
            <h1 className="font-bold text-[15.5px] text-on-surface truncate max-w-[200px]">作品风采展示</h1>
            <button className="p-1.5 text-text-secondary hover:text-[#D14936] active:scale-90 focus:outline-none">
              <Share2 size={20} />
            </button>
          </header>

          {/* Scroll Content */}
          <div className="flex-1 overflow-y-auto no-scrollbar pb-12">
            
            {/* Artwork Banner Display */}
            <div className="w-full h-72 bg-black relative">
              <img 
                src={selectedWork.image} 
                alt={selectedWork.title} 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-4 bg-[#D14936] text-white text-[10px] px-2.5 py-0.5 rounded-full font-semibold">
                非遗云端展厅
              </div>
            </div>

            {/* Description Sheet Container */}
            <div className="p-4 space-y-6">
              
              {/* Core Information Details Header */}
              <div className="bg-[#FFFDFB] border border-[#FCD6C9]/55 rounded-2xl p-4 shadow-sm space-y-4">
                <div className="space-y-1.5">
                  <h2 className="text-[18px] font-bold text-on-surface tracking-wide">{selectedWork.title}</h2>
                  
                  {/* Location locator badge - "在哪里参会发布的" */}
                  <div className="flex items-center gap-1 text-[11.5px] text-[#D14936] font-medium bg-[#FFF5F3] py-1 px-2.5 rounded-lg border border-[#FCD6C9]/40 w-fit">
                    <MapPin size={12} className="text-[#D14936]" />
                    <span>发布于：{selectedWork.location}</span>
                  </div>
                </div>

                {/* Stiff Specs list block */}
                <div className="grid grid-cols-2 gap-2.5 pt-1.5 text-[11.5px] text-text-secondary border-t border-dashed border-[#FBEAD4]">
                  <div className="flex gap-1.5">
                    <Layers size={14} className="text-[#C49B45] flex-shrink-0" />
                    <div>
                      <p className="text-[10px] text-text-placeholder">核心针法</p>
                      <p className="font-bold text-on-surface mt-0.5">{selectedWork.technique}</p>
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    <Flame size={14} className="text-[#D14936] flex-shrink-0" />
                    <div>
                      <p className="text-[10px] text-text-placeholder">丝线材质</p>
                      <p className="font-bold text-on-surface mt-0.5">{selectedWork.material}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Character Author Block */}
              <div className="flex items-center justify-between p-3.5 bg-white border border-[#FBEAD4]/50 rounded-2xl shadow-[0_1px_4px_rgba(0,0,0,0.01)]">
                <div className="flex items-center gap-3">
                  <img 
                    src={selectedWork.author.avatar} 
                    alt={selectedWork.author.name} 
                    className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-sm flex-shrink-0"
                  />
                  <div>
                    <h4 className="text-[14px] font-bold text-on-surface">{selectedWork.author.name}</h4>
                    <span className="text-[9px] bg-amber-50 text-[#C49B45] border border-amber-100 px-1.5 py-0.5 rounded-full font-bold mt-1 inline-block">
                      {selectedWork.author.badge}
                    </span>
                  </div>
                </div>

                <button 
                  onClick={(e) => handleLike(selectedWork.id, e)}
                  className="flex items-center gap-1.5 px-3 py-1.5 border border-[#FCD6C9]/60 hover:text-white bg-[#FFF5F3] text-[#D14936] rounded-full text-xs font-semibold active:opacity-90 transition-all focus:outline-none"
                >
                  <Heart size={13} className="fill-current" />
                  <span>{selectedWork.likes} 点赞</span>
                </button>
              </div>

              {/* Story Description detail */}
              <div className="space-y-2">
                <h3 className="font-bold text-[14.5px] text-on-surface flex items-center gap-1.5">
                  <span className="w-1 h-3.5 bg-lychee-red rounded-sm"></span>作品背后的故事
                </h3>
                <p className="text-[13px] text-text-secondary leading-relaxed bg-[#FFFDFB] p-3.5 rounded-xl border border-dotted border-[#FCD6C9]/50 whitespace-pre-line">
                  {selectedWork.story}
                </p>
              </div>

              {/* Real user feedback comments block */}
              <div className="space-y-3.5">
                <h3 className="font-bold text-[14.5px] text-on-surface flex items-center gap-1.5">
                  <span className="w-1 h-3.5 bg-lychee-red rounded-sm"></span>作品评论 ({selectedWork.commentsList.length})
                </h3>

                {/* Submit new feedback comment overlay bar */}
                <div className="flex items-center gap-2">
                  <input 
                    type="text"
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    placeholder="说点好听的，为非遗技艺点赞..."
                    className="flex-1 bg-[#FFFDFB] border border-[#FBEAD4] rounded-full px-4 py-2 text-xs focus:outline-none focus:border-[#D14936]"
                  />
                  <button 
                    onClick={handleAddComment}
                    className="p-2 bg-[#D14936] text-white rounded-full active:scale-95 transition-all text-xs focus:outline-none flex items-center justify-center font-bold"
                  >
                    <Send size={14} />
                  </button>
                </div>

                <div className="space-y-3 pt-1">
                  {selectedWork.commentsList.length === 0 ? (
                    <p className="text-[11px] text-text-placeholder py-2">暂无留言，写下你的第一句评论吧！💬</p>
                  ) : (
                    selectedWork.commentsList.map((comm, cidx) => (
                      <div key={cidx} className="flex gap-2.5 pb-3 border-b border-gray-50 items-start">
                        <img 
                          src={comm.avatar} 
                          alt="Commenter" 
                          className="w-7 h-7 rounded-full object-cover flex-shrink-0"
                        />
                        <div className="flex-1 space-y-0.5">
                          <div className="flex items-center justify-between">
                            <span className="text-[11.5px] font-bold text-on-surface">{comm.user}</span>
                            <span className="text-[9.5px] text-text-placeholder">{comm.time}</span>
                          </div>
                          <p className="text-[11.5px] text-text-secondary leading-normal">{comm.content}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* NETWORK PUBLISHING SLIDE-UP SHEET MODAL */}
      {showPublishModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 transition-opacity duration-350">
          {/* Backdrop trigger select dismiss */}
          <div className="absolute inset-0" onClick={() => setShowPublishModal(false)} />

          <div className="w-full max-w-[400px] bg-[#FFFBF9] rounded-t-3xl shadow-2xl border-t border-[#FCD6C9] z-10 flex flex-col max-h-[82%] overflow-hidden animate-in slide-in-from-bottom duration-300">
            {/* Top Drag bar visual decor */}
            <div className="w-8 h-1 bg-[#E8CDB0] rounded-full mx-auto my-3 flex-shrink-0" />

            <div className="px-5 pb-3 border-b border-[#FBEAD4]/40 flex justify-between items-center">
              <h3 className="font-bold text-[16px] text-on-surface flex items-center gap-1.5">
                <Palette size={18} className="text-[#D14936]" />
                <span>发布优秀刺绣作品</span>
              </h3>
              <button 
                onClick={() => setShowPublishModal(false)}
                className="p-1 rounded-full bg-slate-100 text-text-placeholder hover:text-text-secondary active:scale-90"
              >
                <X size={16} />
              </button>
            </div>

            {/* Scrollable Form parameters */}
            <form onSubmit={handlePublish} className="flex-1 overflow-y-auto px-5 py-4 space-y-4 no-scrollbar pb-10">
              
              {/* Template Image Picker Decor */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-on-surface block">选择参展图布画样 (模拟在线上传)</label>
                <div className="grid grid-cols-4 gap-2">
                  {[phoenixImg, peonyImg, digitalArtImg, traditionalSalonImg].map((tpl, tplIdx) => {
                    const isSelected = selectedPosterTemplate === tpl;
                    return (
                      <div 
                        key={tplIdx}
                        onClick={() => setSelectedPosterTemplate(tpl)}
                        className={`aspect-square rounded-xl overflow-hidden border-2 cursor-pointer relative ${
                          isSelected ? 'border-[#D14936] ring-2 ring-[#D14936]/10' : 'border-gray-200'
                        }`}
                      >
                        <img src={tpl} alt="Template" className="w-full h-full object-cover" />
                        {isSelected && (
                          <div className="absolute inset-0 bg-[#D14936]/10 flex items-center justify-center">
                            <span className="bg-[#D14936] text-white p-0.5 rounded-full">
                              <Check size={10} strokeWidth={3} />
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Form entries for basic text variables */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-on-surface block">作品标题 名称</label>
                <input 
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="精美牡丹双凤图 / 青丝细绣等..."
                  className="w-full bg-white border border-[#FBEAD4] rounded-xl px-3 py-2 text-xs text-on-surface focus:outline-none focus:border-[#D14936]"
                />
              </div>

              {/* locator meeting - "在哪里参会发布的" */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-on-surface block">分享定位 (关联线下发布讲坛会展)</label>
                <select 
                  value={selectedMeeting}
                  onChange={(e) => setSelectedMeeting(e.target.value)}
                  className="w-full bg-white border border-[#FBEAD4] rounded-xl px-3 py-2 text-[11.5px] text-on-surface focus:outline-none focus:border-[#D14936]"
                >
                  <option value="陈家祠 · 广绣大师技艺交流会">陈家祠 · 广绣大师技艺交流会（线下）</option>
                  <option value="沙面非遗馆 · 时尚新国风刺绣展">沙面非遗馆 · 时尚新国风交流（线下）</option>
                  <option value="广州大剧院 · 数字化三维光影针流会展">广州大剧院 · 数字化针流艺术展（线下）</option>
                  <option value="陈家祠东院 · 古法草木染沙龙会">陈家祠东院 · 草木下午茶（线下）</option>
                  <option value="越秀文化中心 · 非遗创新孵化训练营">越秀文化中心 · 非遗训练班（线下）</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-on-surface block">使用特定针法</label>
                  <input 
                    type="text"
                    required
                    value={newTechnique}
                    onChange={(e) => setNewTechnique(e.target.value)}
                    placeholder="平针/锁针/双面绣"
                    className="w-full bg-white border border-[#FBEAD4] rounded-xl px-3 py-2 text-[11px] text-on-surface focus:outline-none focus:border-[#D14936]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-on-surface block">刺绣用料底材</label>
                  <input 
                    type="text"
                    required
                    value={newMaterial}
                    onChange={(e) => setNewMaterial(e.target.value)}
                    placeholder="桑蚕真丝缎、双股密线"
                    className="w-full bg-white border border-[#FBEAD4] rounded-xl px-3 py-2 text-[11px] text-on-surface focus:outline-none focus:border-[#D14936]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-on-surface block">创作心路故事 & 针法诠释</label>
                <textarea 
                  required
                  rows={3}
                  value={newStory}
                  onChange={(e) => setNewStory(e.target.value)}
                  placeholder="作品耗时多久，背后的指尖心思，或者是向哪位老师请教、在哪里参会发布后的新春联想..."
                  className="w-full bg-white border border-[#FBEAD4] rounded-xl px-3 py-2 text-xs text-on-surface focus:outline-none focus:border-[#D14936] resize-none"
                />
              </div>

              {/* Submit triggers action */}
              <button 
                type="submit"
                className="w-full bg-[#D14936] text-white rounded-xl py-3 text-xs font-bold shadow-[0_2px_8px_rgba(209,73,54,0.15)] hover:bg-[#BF3E2C] active:opacity-95 text-center flex items-center justify-center gap-1.5 focus:outline-none"
              >
                <Check size={14} strokeWidth={2.5} />
                <span>确认网络同步发布作品</span>
              </button>

            </form>
          </div>
        </div>
      )}

      {/* Floating Network Publishing Action Button */}
      <button 
        id="floating-publish-btn"
        onClick={() => setShowPublishModal(true)}
        className="fixed bottom-24 right-5 z-30 flex items-center justify-center bg-lychee-red hover:bg-[#BF3E2C] text-white rounded-full w-12 h-12 shadow-[0_4px_16px_rgba(209,73,54,0.45)] active:scale-90 hover:scale-105 hover:rotate-90 transition-all duration-300 focus:outline-none"
        title="网络发布作品"
      >
        <Plus size={24} strokeWidth={2.5} />
      </button>

    </div>
  );
}
