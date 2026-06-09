import { useState, useEffect } from 'react';
import { 
  Timer, Heart, Zap, ChevronDown, Edit2, Plus, MessageSquare, QrCode, 
  Clipboard, Check, Sparkles, User, Share2, Compass, AlertCircle, MapPin, Users, ArrowLeft, X, Hand, Sparkle
} from 'lucide-react';
import { MOCK_DATA } from '../data';
import { ClapIcon } from '../components/ClapIcon';

type MatchState = 'idle' | 'matching' | 'success';

const ICEBREAKERS = [
  "✨ 你的广绣作品好精美，平常最喜欢哪种经典花鸟构图呀？",
  "🧵 我对双面绣很感兴趣，可以请教你关于劈丝排针的心得吗？",
  "🎨 咱们在同一个非遗工作坊，等会儿休息时要不要直接私下切磋切磋？"
];

const EMBROIDERY_STEPS = [
  {
    title: "1. 劈丝备线",
    desc: "精选100%纯天然桑蚕丝，将红丝线细致由一缕拆分至1/16微米细丝...",
    tip: "极致细度，方能绣出花蕊与羽毛的丝滑绒毛质感"
  },
  {
    title: "2. 木绷上架",
    desc: "越秀特制黑胡桃绷架，紧绷高密香云锦缎，抚平绸面平整如明镜...",
    tip: "绷布越稳，银针运梭才能越发精准，避免起皱，保留线稿风骨"
  },
  {
    title: "3. 描样起稿",
    desc: "笔走龙蛇，落粉白描，精准打底‘岭南荔枝牡丹红’华美服饰线稿...",
    tip: "骨架端正，一针一线依骨顺延，勾勒岭南万物生机"
  },
  {
    title: "4. 金缠锁边",
    desc: "古法盘金针法开启，游光金银铜丝盘旋紧扣，为衣服轮廓锁边...",
    tip: "盘金不仅固定外轮廓，更能带来高质感的锦上添花之光"
  },
  {
    title: "5. 彩韵晕染",
    desc: "采用胭脂红、妃红与鹅黄天然丝，渐变套针晕染出深浅叠染花色...",
    tip: "丝光流动、过渡自然，让绣纹浮现出温润润泽的渐变意境"
  },
  {
    title: "6. 华服落成",
    desc: "大功告成！全幅牡丹华服刺绣杰作完美合璧，红丝良缘等待彼端开启...",
    tip: "非遗传情，匠造缘分。与之契合的绣友电波已接通！"
  }
];

const MY_MARQUEE_TAGS_1 = [
  "✨ 广绣非遗传人",
  "🪡 1/16 劈丝极细作",
  "🌸 牡丹套针晕染",
  "🧶 金银线盘金垫高",
  "📍 陈家祠非遗中堂",
  "🕊️ 百鸟朝凤针法",
  "🎨 岭南花果技艺"
];

const MY_MARQUEE_TAGS_2 = [
  "💎 双面异面双色绣",
  "👗 中式旗袍服饰同好",
  "🍁 荔枝红底纹巧物",
  "🌟 寻创意切磋伴友",
  "🧭 广州市青年文化馆",
  "🔥 手工慢制守护者",
  "🧵 八分极细桑蚕丝"
];

const PRESET_INTENTS = [
  "🧵 探讨经典广绣针法 (劈丝、双面套针、金银盘线)",
  "🌸 研究荔枝牡丹传统构图与染色并探讨传统国画配色",
  "👗 中式华服高端刺绣实物研发与面料设计同好交流",
  "🕊️ 经典粤绣《百鸟朝凤》复刻切磋并探讨高超劈丝经验",
  "🎨 探索青年非遗文创潮流跨界，寻求出海或联名合作"
];

const PRESET_TAG_GROUPS = {
  "经典技艺": ["1/16极细劈丝", "经典双面绣", "乱针羽毛套", "盘金垫高", "钉金绣法", "洒线绣"],
  "刺绣题材": ["百鸟朝凤", "岭南红荔", "国色牡丹", "三羊启泰", "龙凤呈祥"],
  "寻伴意向": ["同好切磋", "面作交流", "商业开发", "非遗文创", "拜师学艺", "慢手作联盟"]
};

export default function MatchPage({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const [matchState, setMatchState] = useState<MatchState>('idle');
  const [timeLeft, setTimeLeft] = useState(1 * 3600 + 42 * 60 + 7); // 1:42:07
  const [selectedTopic, setSelectedTopic] = useState<number | null>(null);
  const [wechatSwapped, setWechatSwapped] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [matchingProgress, setMatchingProgress] = useState(0);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [patternIndex, setPatternIndex] = useState(0);

  // Intent and Tags customization state
  const [customIntent, setCustomIntent] = useState("喜欢探讨经典广绣针法与劈丝");
  const [myTags, setMyTags] = useState(['叶子针法', '双面刺绣']);
  const [editingIntent, setEditingIntent] = useState(false);
  const [editingTags, setEditingTags] = useState(false);
  const [intentInput, setIntentInput] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [tagsTemp, setTagsTemp] = useState<string[]>([]);

  const handleOpenIntentEdit = () => {
    setIntentInput(customIntent);
    setEditingIntent(true);
  };

  const handleSaveIntent = () => {
    const trimmed = intentInput.trim();
    if (!trimmed) {
      showToast("⚠️ 个性意向宣告不能为空");
      return;
    }
    setCustomIntent(trimmed);
    setEditingIntent(false);
    showToast("✨ 意向已同步至雷达发射塔，正在重新广播");
  };

  const handleOpenTagsEdit = () => {
    setTagsTemp([...myTags]);
    setTagInput("");
    setEditingTags(true);
  };

  const handleToggleTempTag = (label: string) => {
    if (tagsTemp.includes(label)) {
      setTagsTemp(prev => prev.filter(t => t !== label));
    } else {
      if (tagsTemp.length >= 6) {
        showToast("⚠️ 最多绑定 6 个契合标签");
        return;
      }
      setTagsTemp(prev => [...prev, label]);
    }
  };

  const handleRemoveTempTag = (label: string) => {
    setTagsTemp(prev => prev.filter(t => t !== label));
  };

  const handleAppendCustomTag = () => {
    const trimmed = tagInput.trim();
    if (!trimmed) return;
    if (tagsTemp.includes(trimmed)) {
      showToast("⚠️ 该标签已存在于候选列表");
      return;
    }
    if (tagsTemp.length >= 6) {
      showToast("⚠️ 最多绑定 6 个契合标签");
      return;
    }
    setTagsTemp(prev => [...prev, trimmed]);
    setTagInput("");
  };

  const handleSaveTags = () => {
    if (tagsTemp.length === 0) {
      showToast("⚠️ 请至少选定 1 个共鸣标签");
      return;
    }
    setMyTags([...tagsTemp]);
    setEditingTags(false);
    showToast("✨ 共鸣标签重组完毕，正在更新磁场算法");
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
    const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast(null);
    }, 2800);
  };

  const handleMatchAction = () => {
    if (matchState !== 'idle') return;
    setMatchState('matching');
    setMatchingProgress(0);
    setCurrentStepIndex(0);
    showToast("✨ 已为您开启雷达共鸣，进入刺绣巧夺工巧匹配...");
  };

  // Process simulation interval for 'matching' step-by-step
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (matchState === 'matching') {
      setPatternIndex(Math.floor(Math.random() * 4));
      interval = setInterval(() => {
        setMatchingProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval!);
            setTimeout(() => {
              setMatchState('success');
              showToast("🎉 丝线共鸣成功！匹配到同场非遗师友「陈秀秋」");
            }, 500);
            return 100;
          }
          // Increment step value. Takes ~6 seconds.
          const next = prev + 2;
          
          // Determine active step index
          if (next < 16) setCurrentStepIndex(0);
          else if (next < 32) setCurrentStepIndex(1);
          else if (next < 48) setCurrentStepIndex(2);
          else if (next < 66) setCurrentStepIndex(3);
          else if (next < 84) setCurrentStepIndex(4);
          else setCurrentStepIndex(5);

          return next;
        });
      }, 120); // total 50 cycles * 120ms = ~6000ms
    } else {
      setMatchingProgress(0);
      setCurrentStepIndex(0);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [matchState]);

  useEffect(() => {
    if (matchState === 'success') {
      const timer = setTimeout(() => {
        onNavigate?.('chat');
      }, 3000); 
      return () => clearTimeout(timer);
    }
  }, [matchState, onNavigate]);

  const handleTopicClick = (index: number) => {
    setSelectedTopic(index);
    showToast(`💬 破冰段落「${ICEBREAKERS[index].slice(2, 11)}...」已为你预载复制，可在聊天中点击发送`);
  };

  const handleWechatSwap = () => {
    setWechatSwapped(true);
    showToast("🤝 面交微信共享成功！已将对方微信号复制到剪贴板");
  };

  return (
    <div className="flex flex-col h-full bg-[#FCF8F5] relative overflow-hidden" id="match-root">
      
      {/* Dynamic Style block for Custom Animations for Soul Radar & infinite loop tags */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-left {
          display: flex;
          width: max-content;
          animation: marquee 18s linear infinite;
        }
        .animate-marquee-right {
          display: flex;
          width: max-content;
          animation: marquee 18s linear infinite reverse;
        }
        @keyframes needleFloat {
          0%, 100% { transform: translateY(0px) rotate(45deg); }
          50% { transform: translateY(-12px) rotate(32deg) scale(1.08); }
        }
        .animate-needle {
          animation: needleFloat 1.2s ease-in-out infinite;
        }
        @keyframes shine {
          0%, 100% { opacity: 0.8; filter: drop-shadow(0 0 4px rgba(209,73,54,0.4)); }
          50% { opacity: 1; filter: drop-shadow(0 0 14px rgba(209,73,54,0.95)); }
        }
        .animate-stitch-active {
          animation: shine 1.5s infinite;
        }
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        @keyframes zoomIn {
          from { transform: scale(0.92); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes orbitSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes orbitSpinReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .orbit-ring-1 { animation: orbitSpin 30s linear infinite; }
        .orbit-ring-reverse-1 { animation: orbitSpinReverse 30s linear infinite; }
        .orbit-ring-2 { animation: orbitSpinReverse 40s linear infinite; }
        .orbit-ring-reverse-2 { animation: orbitSpin 40s linear infinite; }
        .orbit-ring-3 { animation: orbitSpin 50s linear infinite; }
        .orbit-ring-reverse-3 { animation: orbitSpinReverse 50s linear infinite; }
        @keyframes avatarSlideLeft {
          0% { transform: translateX(-50px); }
          15% { transform: translateX(-35px); }
          45% { transform: translateX(-35px); }
          70% { transform: translateX(12px); }
          100% { transform: translateX(12px); }
        }
        @keyframes avatarSlideRight {
          0% { transform: translateX(50px); }
          15% { transform: translateX(35px); }
          45% { transform: translateX(35px); }
          70% { transform: translateX(-12px); }
          100% { transform: translateX(-12px); }
        }
        @keyframes handPopLeft {
          0% { opacity: 0; transform: scale(0.5) rotate(-20deg) translate(0, 0); }
          15% { opacity: 0; transform: scale(0.5) rotate(-20deg) translate(0, 0); }
          25% { opacity: 1; transform: scale(1) rotate(15deg) translate(30px, -5px); }
          35% { opacity: 1; transform: scale(1) rotate(15deg) translate(30px, -5px); }
          45% { opacity: 1; transform: scale(1.1) rotate(30deg) translate(45px, 0px); }
          50% { opacity: 0; transform: scale(1.3) rotate(35deg) translate(50px, 0px); }
          100% { opacity: 0; transform: scale(0) rotate(35deg) translate(50px, 0px); }
        }
        @keyframes handPopRight {
          0% { opacity: 0; transform: scale(0.5) rotate(20deg) translate(0, 0) scaleX(-1); }
          15% { opacity: 0; transform: scale(0.5) rotate(20deg) translate(0, 0) scaleX(-1); }
          25% { opacity: 1; transform: scale(1) rotate(-15deg) translate(-30px, -5px) scaleX(-1); }
          35% { opacity: 1; transform: scale(1) rotate(-15deg) translate(-30px, -5px) scaleX(-1); }
          45% { opacity: 1; transform: scale(1.1) rotate(-30deg) translate(-45px, 0px) scaleX(-1); }
          50% { opacity: 0; transform: scale(1.3) rotate(-35deg) translate(-50px, 0px) scaleX(-1); }
          100% { opacity: 0; transform: scale(0) rotate(-35deg) translate(-50px, 0px) scaleX(-1); }
        }
        @keyframes clapImpact {
          0% { opacity: 0; transform: scale(0.5) rotate(-45deg); }
          44% { opacity: 0; transform: scale(0.5) rotate(-45deg); }
          45% { opacity: 1; transform: scale(1.2) rotate(0deg); }
          55% { opacity: 0; transform: scale(1.8) rotate(15deg); }
          100% { opacity: 0; transform: scale(0); }
        }
      `}</style>

      {/* Toast Alert */}
      {toast && (
        <div className="absolute top-[60px] left-1/2 -translate-x-1/2 z-50 bg-[#2E2825]/95 backdrop-blur-md text-[#FFFBF9] px-4 py-2.5 rounded-full text-xs font-semibold shadow-xl flex items-center gap-2 border border-orange-200/20 transition-all animate-[bounce_0.4s_ease-out_1]">
          <Sparkles size={14} className="text-[#CDA16A]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <header className="px-4 py-3 flex justify-between items-center bg-white sticky top-0 z-10 border-b border-orange-100/50 shadow-sm">
        <h1 className="font-semibold text-base text-lychee-red tracking-wider flex items-center gap-1.5 mx-auto">
          <span className="w-2.5 h-2.5 bg-lychee-red rounded-full inline-block animate-ping"></span>
          和拍寻友 · 丝路问情
        </h1>
      </header>

      {/* PRIMARY RENDER OUTLET */}
      {matchState === 'idle' && (
        <main className="flex-1 overflow-y-auto px-4 py-4 flex flex-col no-scrollbar justify-between">
          
          {/* Top Activity Banner info */}
          <section className="bg-white rounded-xl p-4 border border-[#FBEAD4] shadow-sm mb-4 flex-shrink-0">
            <div className="flex justify-between items-start">
              <div className="flex gap-3">
                <img 
                  alt="Workshop" 
                  className="w-12 h-12 rounded-lg object-cover flex-shrink-0 border border-[#F0D5D0]" 
                  src="https://lh3.googleusercontent.com/aida/AP1WRLsNBMweULcl01egDZCLmzZOiRVIQIWfuk4niRA3ljx1QE3DVgNAtnjlj4ywft0pJdhqsDU5wPnycnuRT64miXG8O7bIrihM85bRWJEMReuM6VxKgwtvw0nT9X3GWVoCFIgmGww66zrFD0HdvGcuo8DTIYV6YnGtRG6cG89AkPo_SJ1h7hg2OxnD47OwnZycx9c9StAcn8ntg-MfK3cTkGGjp--Ghma0-Nfi6Blu5et2GzGmQc5cCGyVzvk" 
                />
                <div className="flex flex-col justify-center">
                  <span className="text-[11px] text-[#CDA16A] font-bold mb-0.5 tracking-wide">本场非遗茶歇活跃进行中</span>
                  <h2 className="text-sm font-semibold text-on-surface">越秀区文德北路非遗广绣馆</h2>
                </div>
              </div>
              <div className="w-2.5 h-2.5 bg-needlework-green rounded-full mt-1.5 animate-pulse"></div>
            </div>
            
            <div className="mt-4 pt-3.5 border-t border-[#F2E5DE] flex justify-between items-center text-xs">
              <div className="flex items-center gap-2">
                <Compass size={16} className="text-[#CDA16A] animate-spin duration-[4000ms]" />
                <span className="text-xs font-semibold text-[#5A413B]">38位绣师在场研讨</span>
              </div>
              <div className="bg-[#FFF5F2] border border-[#FDE5DC] py-1 px-3 rounded-full text-[11px] font-bold text-lychee-red flex items-center gap-1">
                <span>倒计时约</span>
                <span className="font-mono text-xs">{formatTime(timeLeft)}</span>
              </div>
            </div>
          </section>

          {/* Celestial Cosmic / Soul Matching Area */}
          <section className="flex-1 flex flex-col items-center justify-center min-h-[220px] relative py-2">
            
            {/* Pulsing cosmic orbits (Soul MATCH STYLE) */}
            <div className="absolute w-[290px] h-[290px] rounded-full border-2 border-dashed border-[#CDA16A]/10 animate-[spin_60s_linear_infinite] pointer-events-none flex items-center justify-center">
              <div className="absolute top-0 w-2.5 h-2.5 rounded-full bg-[#CDA16A] shadow-[0_0_8px_#CDA16A]"></div>
            </div>
            <div className="absolute w-[220px] h-[220px] rounded-full border border-lychee-red/10 animate-[spin_25s_linear_infinite_reverse] pointer-events-none">
              <div className="absolute bottom-4 right-10 w-2 h-2 rounded-full bg-lychee-red shadow-[0_0_6px_#D14936]"></div>
            </div>
            <div className="absolute w-[160px] h-[160px] rounded-full border border-[#EDE1D9] animate-[spin_12s_linear_infinite] pointer-events-none"></div>

            {/* Glowing silk aura blur background */}
            <div className="absolute w-44 h-44 bg-gradient-to-tr from-lychee-red/15 to-[#CDA16A]/15 rounded-full blur-2xl animate-pulse duration-[3000ms]"></div>

            {/* Breathing Soul Interactive core button (Redesigned Glowing Orb) */}
            <div 
              onClick={handleMatchAction}
              className="group relative cursor-pointer flex flex-col items-center justify-center select-none active:scale-95 transition-all duration-300 z-10 w-44 h-44"
            >
              {/* Outer dynamic glowing auras - deeply blurred and orbital */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#3111A9]/20 via-lychee-red/40 to-silk-gold/30 blur-2xl scale-125 animate-pulse duration-1000 group-hover:opacity-100 opacity-90 transition-opacity"></div>
              <div className="absolute inset-0 rounded-full bg-gradient-to-b from-lychee-red/30 to-[#4A20D1]/20 blur-3xl scale-[1.35] animate-[spin_6s_linear_infinite]"></div>

              {/* The bright glossy Orb */}
              <div className="relative w-36 h-36 rounded-full bg-white shadow-[inset_0_-8px_24px_rgba(209,73,54,0.2),inset_0_8px_20px_rgba(205,161,106,0.3),0_12px_36px_rgba(209,73,54,0.4)] flex flex-col items-center justify-center overflow-hidden border-[0.5px] border-white backdrop-blur-md">
                
                {/* Inner floating colored glows for that Soul-like 3D feel */}
                <div className="absolute -bottom-6 -left-2 w-28 h-28 bg-lychee-red/50 blur-[20px] rounded-full"></div>
                <div className="absolute -top-4 -right-4 w-28 h-28 bg-silk-gold/40 blur-[20px] rounded-full"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/90 blur-xl rounded-full mix-blend-overlay"></div>

                {/* Hand Clap Icon Composition */}
                <div className="z-10 flex flex-col items-center justify-center mix-blend-multiply drop-shadow-sm transition-transform duration-500 group-hover:scale-110">
                  <div className="mb-1.5 mt-2 text-lychee-red">
                    <ClapIcon size={46} />
                  </div>
                  <span className="text-[12px] text-lychee-red font-bold tracking-widest mt-0.5" style={{ textShadow: '0px 2px 4px rgba(255,255,255,0.9), 0px 0px 4px rgba(255,255,255,0.8)' }}>
                    和拍
                  </span>
                </div>

                {/* Top glossy reflection curved overlay indicating sphere */}
                <div className="absolute top-[3px] left-1/2 -translate-x-1/2 w-[110px] h-12 bg-gradient-to-b from-white to-white/0 blur-[2px] rounded-[100%] opacity-80 mix-blend-overlay pointer-events-none"></div>
              </div>
            </div>

            {/* Interactive hint context */}
            <div className="mt-8 text-center px-6">
              <p className="text-xs font-semibold text-[#5A413B] tracking-wide flex items-center gap-1.5 bg-[#FAF2EE] px-4 py-2 rounded-full border border-[#EDE1D9] text-orange-950 animate-pulse">
                <span>🧬 戳一戳连通本场师友的「广绣红丝电波」</span>
              </p>
            </div>
          </section>

          {/* Sticky footer preference information */}
          <section className="mt-auto space-y-1 pt-2 flex-shrink-0">
            {/* Current intent status */}
            <div className="bg-white rounded-xl shadow-sm border border-[#FBEAD4] p-3.5 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img src={MOCK_DATA.user.avatar} className="w-9 h-9 rounded-full border-2 border-silk-gold object-cover" alt="User" />
                  <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-needlework-green border-2 border-white rounded-full"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-[#5A413B]">我的对谈意向</h4>
                  <p className="text-[10px] text-text-secondary mt-0.5 truncate max-w-[190px]">{customIntent}</p>
                </div>
              </div>
              <button 
                onClick={handleOpenIntentEdit}
                className="bg-[#FAF2EE] hover:bg-[#F2E5DE] text-[#CDA16A] px-2.5 py-1 rounded-lg text-[11px] font-bold border border-[#E9DDD7] flex items-center gap-1 transition-all flex-shrink-0 active:scale-95"
              >
                <span>切换</span>
                <ChevronDown size={11} />
              </button>
            </div>

            {/* Standard static list of my target tags */}
            <div className="bg-white rounded-xl p-3.5 shadow-sm border border-[#FBEAD4]">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-sm font-bold text-[#5A413B] tracking-wide">我的和拍标签</h3>
                <button 
                  onClick={handleOpenTagsEdit}
                  className="text-xs text-[#CDA16A] font-semibold flex items-center gap-0.5 hover:opacity-80 active:scale-95 transition-all"
                >
                  <Edit2 size={12} /> 编辑
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {myTags.map((tag, idx) => (
                  <span 
                    key={idx} 
                    className="px-3 py-1 rounded-full text-[12.5px] font-medium bg-[#FFF7F5] border border-[#FBEAD4] text-lychee-red shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
                <span 
                  onClick={handleOpenTagsEdit}
                  className="px-3 py-1 rounded-full text-[12.5px] font-semibold bg-[#EBF5F0] border border-[#D1EAE0] text-[#2D7A58] cursor-pointer hover:bg-[#DDF0E7] active:scale-95 transition-all shadow-sm"
                >
                  + 添加标签
                </span>
              </div>
            </div>
          </section>

        </main>
      )}

      {/* MATCHING WAITING SCREEN - DETAILED STEP-BY-STEP EMBROIDER FLOW */}
      {matchState === 'matching' && (
        <main className="flex-1 px-4 py-4 flex flex-col justify-between overflow-y-auto overflow-x-hidden no-scrollbar w-full" id="matching-waiting-panel">
          
          {/* Top Attributes Banner Card (会场人员, 地点, 茶歇计时) */}
          <section className="bg-white/95 backdrop-blur-md rounded-xl p-3.5 border border-[#FBEAD4] shadow-md flex-shrink-0">
            <div className="flex items-center gap-1.2 pb-2 border-b border-[#F5E6E3] mb-3 justify-between">
              <div className="flex items-center gap-1.5">
                <span className="bg-lychee-red/10 p-1 rounded-md text-lychee-red flex items-center">
                  <Compass size={13} className="animate-spin duration-[4500ms]" />
                </span>
                <span className="text-[11.5px] font-bold text-[#5A413B]">非遗茶歇现场属性监测</span>
              </div>
              <button 
                onClick={() => setMatchState('idle')}
                className="text-[10.5px] font-bold bg-[#FAF2EE] text-lychee-red hover:bg-[#F2DCDA] border border-[#FBEAD4] px-2.5 py-1 rounded-md transition-all active:scale-95"
              >
                取消雷达
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-2.5">
              <div className="bg-[#FAF7F5] p-2.5 border border-[#E9DDD7]/60 rounded-xl leading-none">
                <div className="flex items-center gap-1 text-[10px] text-text-secondary">
                  <MapPin size={11} className="text-[#CDA16A]" />
                  <span>指定中庭会场</span>
                </div>
                <p className="text-xs font-bold text-on-surface mt-1.5 truncate">文德北路非遗1层</p>
              </div>
              
              <div className="bg-[#FAF7F5] p-2.5 border border-[#E9DDD7]/60 rounded-xl leading-none">
                <div className="flex items-center gap-1 text-[10px] text-text-secondary">
                  <Users size={11} className="text-needlework-green" />
                  <span>当前同场活跃绣友</span>
                </div>
                <p className="text-xs font-bold text-needlework-green mt-1.5 flex items-center gap-1">
                  <span>38位广绣师友</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-needlework-green inline-block animate-ping"></span>
                </p>
              </div>
            </div>

            <div className="bg-[#FFF5F2] border border-[#FDE5DC] px-3 py-2 rounded-xl flex items-center justify-between text-xs font-bold">
              <span className="text-[#5A413B] flex items-center gap-1">
                <Timer size={13} className="text-[#CDA16A]" /> 茶歇自由学术交流倒计时:
              </span>
              <span className="font-mono text-lychee-red tracking-wider">
                {formatTime(timeLeft)}
              </span>
            </div>
          </section>

          {/* Central Loop Wood Hoop Progress: Step-by-Step Garment Needlework process + 3D Orbital Tags */}
          <section className="flex-1 my-3 flex flex-col items-center justify-center relative overflow-visible h-full">
            
            {/* 3D ORBITAL TAG RINGS - Faded into background */}
            <div className="absolute inset-0 z-0 opacity-40 mix-blend-multiply pointer-events-none flex items-center justify-center">
              {/* Ring 1 - Closest to Hoop (256px radius approx) */}
              <div className="absolute top-1/2 left-1/2 w-[240px] h-[240px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D14936]/10 orbit-ring-1">
              {/* Tag 1 (Top) */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 drop-shadow-sm">
                <div className="orbit-ring-reverse-1 flex items-center justify-center">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/70 backdrop-blur-md border border-[#FBEAD4] text-lychee-red text-[9px] font-bold shadow-sm whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-lychee-red"></span>叶子针法
                  </div>
                </div>
              </div>
              {/* Tag 2 (Bottom) */}
              <div className="absolute top-[100%] left-1/2 -translate-x-1/2 -translate-y-1/2 drop-shadow-sm">
                <div className="orbit-ring-reverse-1 flex items-center justify-center">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/70 backdrop-blur-md border border-[#FDE5DC] text-[#D14936] text-[9px] font-bold shadow-sm whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D14936]"></span>商业出海合作
                  </div>
                </div>
              </div>
              {/* Tag 3 (Left) */}
              <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 drop-shadow-sm">
                <div className="orbit-ring-reverse-1 flex items-center justify-center">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF7F5]/80 backdrop-blur-md border border-[#FBEAD4] text-lychee-red text-[9px] font-bold shadow-sm whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-lychee-red"></span>双面刺绣
                  </div>
                </div>
              </div>
              {/* Tag 4 (Right) */}
              <div className="absolute top-1/2 left-[100%] -translate-x-1/2 -translate-y-1/2 drop-shadow-sm">
                <div className="orbit-ring-reverse-1 flex items-center justify-center">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/70 backdrop-blur-md border border-[#F9D9CF] text-[#D14936] text-[9px] font-bold shadow-sm whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D14936]"></span>岭南红荔
                  </div>
                </div>
              </div>
            </div>

            {/* Ring 2 - Middle (316px radius) rotated statically by 45 deg */}
            <div className="absolute top-1/2 left-1/2 w-[316px] h-[316px] -translate-x-1/2 -translate-y-1/2 rotate-45 pointer-events-none">
              <div className="w-full h-full rounded-full border border-[#CDA16A]/15 orbit-ring-2">
                {/* Tag 1 (Top) */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 drop-shadow-sm">
                  <div className="orbit-ring-reverse-2 flex items-center justify-center">
                    <div className="-rotate-45 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCFAF7]/90 backdrop-blur-md border border-[#FBEAD4] text-[#CDA16A] text-[9.5px] font-bold shadow-sm whitespace-nowrap">
                      <span className="w-1 h-3 rounded-full bg-[#CDA16A]"></span>1/16极细劈丝
                    </div>
                  </div>
                </div>
                {/* Tag 2 (Bottom) */}
                <div className="absolute top-[100%] left-1/2 -translate-x-1/2 -translate-y-1/2 drop-shadow-sm">
                  <div className="orbit-ring-reverse-2 flex items-center justify-center">
                    <div className="-rotate-45 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 backdrop-blur-md border border-[#E9DDD7] text-[#5A413B] text-[9.5px] font-bold shadow-sm whitespace-nowrap">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5A413B]"></span>百鸟朝凤复刻
                    </div>
                  </div>
                </div>
                {/* Tag 3 (Left) */}
                <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 drop-shadow-sm">
                  <div className="orbit-ring-reverse-2 flex items-center justify-center">
                    <div className="-rotate-45 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF2EE]/90 backdrop-blur-md border border-[#FDE5DC] text-[#CDA16A] text-[9.5px] font-bold shadow-sm whitespace-nowrap">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#CDA16A]"></span>经典广绣传承
                    </div>
                  </div>
                </div>
                {/* Tag 4 (Right) */}
                <div className="absolute top-1/2 left-[100%] -translate-x-1/2 -translate-y-1/2 drop-shadow-sm">
                  <div className="orbit-ring-reverse-2 flex items-center justify-center">
                    <div className="-rotate-45 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 backdrop-blur-md border border-[#E9DDD7] text-[#5A413B] text-[9.5px] font-bold shadow-sm whitespace-nowrap">
                      <span className="w-1.5 h-1.5 rounded-full border border-[#5A413B]"></span>传统国画题材
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Ring 3 - Outer (386px radius) */}
            <div className="absolute top-1/2 left-1/2 w-[390px] h-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#2D7A58]/10 orbit-ring-3 pointer-events-none">
              {/* Tag 1 (Top) */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 drop-shadow-sm opacity-90">
                <div className="orbit-ring-reverse-3 flex items-center justify-center">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EBF7F2]/80 backdrop-blur-md border border-[#A8DEC8] text-[#2D7A58] text-[9.5px] font-bold shadow-sm whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2D7A58]"></span>乱针羽毛套
                  </div>
                </div>
              </div>
              {/* Tag 2 (Bottom) */}
              <div className="absolute top-[100%] left-1/2 -translate-x-1/2 -translate-y-1/2 drop-shadow-sm opacity-90">
                <div className="orbit-ring-reverse-3 flex items-center justify-center">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-[#D5EAE1] text-[#2D7A58] text-[9.5px] font-bold shadow-sm whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2D7A58]"></span>同城面授交流
                  </div>
                </div>
              </div>
              {/* Tag 3 (Left) */}
              <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 drop-shadow-sm opacity-90">
                <div className="orbit-ring-reverse-3 flex items-center justify-center">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 backdrop-blur-md border border-[#E9DDD7] text-[#5A413B] text-[9.5px] font-bold shadow-sm whitespace-nowrap">
                    <span className="w-1 h-2 rounded-full bg-[#5A413B]"></span>盘金垫高
                  </div>
                </div>
              </div>
              {/* Tag 4 (Right) */}
              <div className="absolute top-1/2 left-[100%] -translate-x-1/2 -translate-y-1/2 drop-shadow-sm opacity-90">
                <div className="orbit-ring-reverse-3 flex items-center justify-center">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCFAF7]/90 backdrop-blur-md border border-[#FBEAD4] text-[#CDA16A] text-[9.5px] font-bold shadow-sm whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#CDA16A]"></span>文创跨界设计
                  </div>
                </div>
              </div>
            </div>
            </div>

            {/* Wooden Embroidery Hoop (绣绷) */}
            <div className="w-[195px] h-[195px] rounded-full bg-[#FCFAF7] border-[7px] border-[#CDA16A] shadow-[0_10px_28px_rgba(205,161,106,0.35),inset_0_0_20px_rgba(205,161,106,0.1)] z-10 relative flex items-center justify-center animate-[pulse_3s_infinite]">
              
              {/* Outer metal clamp structure for realistic wood look */}
              <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-[#B7884E] w-6 h-3 rounded-sm border border-black/10 flex items-center justify-center shadow-sm">
                <div className="w-3 h-1 bg-white/20 rounded-full"></div>
              </div>

              {/* Silk translucent filter cloth design */}
              <div className="absolute inset-0 bg-cover bg-center rounded-full opacity-10 bg-[radial-gradient(#E2CAA7_1px,transparent_1px)] [background-size:8px_8px]"></div>

              {/* Glowing outer progress indicator border */}
              <div className="absolute inset-1 border border-orange-200/50 rounded-full"></div>

              {/* Traditional Qipao/Vestment Stitching Path */}
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg viewBox="0 0 100 120" className="w-20 h-24 text-on-surface">
                  {/* Pattern 0: Traditional Qipao & Peony */}
                  {patternIndex === 0 && (
                    <>
                      <path d="M 50 15 C 38 15, 34 22, 28 26 C 24 30, 26 38, 26 44 C 23 48, 14 52, 10 56 C 8 58, 12 62, 15 62 C 22 62, 24 54, 25 50 L 25 105 C 25 110, 75 110, 75 105 L 75 50 C 76 54, 78 62, 85 62 C 88 62, 92 58, 90 56 C 86 52, 77 48, 74 44 C 74 38, 76 30, 72 26 C 66 22, 62 15, 50 15 Z" fill="none" stroke="#CDA16A" strokeWidth="1.2" strokeDasharray="2,2" className="opacity-60" />
                      <path d="M 50 63 Q 42 56, 38 66 T 50 76 T 62 66 Z M 50 76 Q 45 82, 50 90 Q 55 82, 50 76" fill="none" stroke="#D14936" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="100" strokeDashoffset={100 - matchingProgress} className="animate-stitch-active" style={{ transition: 'stroke-dashoffset 0.15s ease-out' }} />
                      <path d="M 38 66 Q 28 68, 30 76 M 62 66 Q 72 68, 70 76" fill="none" stroke="#2D7A58" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="60" strokeDashoffset={Math.max(0, 60 - (matchingProgress - 30) * 1.6)} style={{ transition: 'stroke-dashoffset 0.15s ease-out' }} />
                      <path d="M 40 22 C 45 24, 55 24, 60 22" fill="none" stroke="#CDA16A" strokeWidth="1.5" strokeDasharray="30" strokeDashoffset={Math.max(0, 30 - matchingProgress * 0.4)} style={{ transition: 'stroke-dashoffset 0.15s ease-out' }} />
                    </>
                  )}
                  {/* Pattern 1: Blue & White Porcelain Vase */}
                  {patternIndex === 1 && (
                    <>
                      <path d="M 35 15 C 35 20, 45 20, 45 35 C 45 70, 20 80, 25 110 C 30 115, 70 115, 75 110 C 80 80, 55 70, 55 35 C 55 20, 65 20, 65 15 Z" fill="none" stroke="#CDA16A" strokeWidth="1.2" strokeDasharray="2,2" className="opacity-60" />
                      <path d="M 45 45 Q 60 55, 40 85 M 50 65 Q 65 80, 55 105" fill="none" stroke="#1296db" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="120" strokeDashoffset={120 - matchingProgress * 1.2} style={{ transition: 'stroke-dashoffset 0.15s ease-out' }} />
                      <path d="M 45 45 Q 35 40, 40 35 M 40 85 Q 30 80, 35 75 M 55 105 Q 65 100, 60 95" fill="none" stroke="#2D7A58" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="60" strokeDashoffset={Math.max(0, 60 - (matchingProgress - 30) * 1.6)} style={{ transition: 'stroke-dashoffset 0.15s ease-out' }} />
                    </>
                  )}
                  {/* Pattern 2: Traditional Architecture Pavilion */}
                  {patternIndex === 2 && (
                    <>
                      <path d="M 10 50 Q 50 25, 90 50 M 20 55 Q 50 35, 80 55 M 30 55 L 30 110 M 70 55 L 70 110 M 15 110 L 85 110" fill="none" stroke="#CDA16A" strokeWidth="1.2" strokeDasharray="2,2" className="opacity-60" />
                      <path d="M 25 50 Q 50 25, 75 50 M 45 25 L 45 15 M 55 25 L 55 15 M 40 15 L 60 15" fill="none" stroke="#D14936" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="140" strokeDashoffset={140 - matchingProgress * 1.4} style={{ transition: 'stroke-dashoffset 0.15s ease-out' }} />
                      <path d="M 40 55 L 40 110 M 60 55 L 60 110" fill="none" stroke="#2D7A58" strokeWidth="1.8" strokeDasharray="60" strokeDashoffset={Math.max(0, 60 - (matchingProgress - 30) * 1.6)} style={{ transition: 'stroke-dashoffset 0.15s ease-out' }} />
                    </>
                  )}
                  {/* Pattern 3: Folding Fan & Mountains */}
                  {patternIndex === 3 && (
                    <>
                      <path d="M 20 40 A 50 50 0 0 1 80 40 L 50 90 Z" fill="none" stroke="#CDA16A" strokeWidth="1.2" strokeDasharray="2,2" className="opacity-60" />
                      <path d="M 30 43 L 50 90 M 40 37 L 50 90 M 60 37 L 50 90 M 70 43 L 50 90" fill="none" stroke="#E97666" strokeWidth="1.5" strokeDasharray="100" strokeDashoffset={Math.max(0, 100 - matchingProgress)} style={{ transition: 'stroke-dashoffset 0.15s ease-out' }} />
                      <path d="M 35 55 Q 40 45, 45 60 T 55 55" fill="none" stroke="#2D7A58" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="60" strokeDashoffset={Math.max(0, 60 - (matchingProgress - 30) * 1.6)} style={{ transition: 'stroke-dashoffset 0.15s ease-out' }} />
                    </>
                  )}
                </svg>

                {/* Animated Flying/Stitching Needle 🪡 */}
                <div 
                  className="absolute animate-needle z-20 pointer-events-none"
                  style={{
                    left: `${50 + 26 * Math.sin((matchingProgress / 100) * Math.PI * 8)}%`,
                    top: `${50 + 19 * Math.cos((matchingProgress / 100) * Math.PI * 6)}%`,
                    transition: 'left 0.3s ease, top 0.3s ease'
                  }}
                >
                  <svg className="w-6 h-6 text-[#CDA16A] drop-shadow-md" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.5 3C18.1 3 17 4.1 17 5.5C17 6.1 17.2 6.6 17.6 7L3 21.6L4.4 23L19 8.4C19.4 8.8 19.9 9 20.5 9C21.9 9 23 7.9 23 6.5C23 5.1 21.9 3 19.5 3ZM19.5 6.5C19 6.5 18.5 6.1 18.5 5.5C18.5 5 19 4.5 19.5 4.5C20.1 4.5 20.5 5 20.5 5.5C20.5 6.1 20.1 6.5 19.5 6.5Z" />
                    <path d="M 12 12 Q 18 18, 23 23" fill="none" stroke="#D14936" strokeWidth="1.5" strokeDasharray="3,3" />
                  </svg>
                </div>
              </div>

              {/* Progress floating badge */}
              <div className="absolute bottom-4 right-5 bg-black/60 backdrop-blur-sm text-[9px] font-mono font-bold text-white px-2 py-0.5 rounded-full select-none shadow-md">
                {matchingProgress}%
              </div>
            </div>

          </section>

        </main>
      )}

      {/* SUCCESS DISPLAY LAYOUT (Enlarged Animation with Full Screen Centering) */}
      {matchState === 'success' && (
        <main className="flex-1 overflow-visible px-4 py-4 flex flex-col justify-center items-center relative z-50">
          
          <div className="flex flex-col items-center justify-center scale-[1.3] md:scale-[1.5] transition-transform duration-500 origin-center drop-shadow-2xl">
            {/* Edge契合Badge */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-gradient-to-r from-lychee-red to-[#D14936] text-white text-[10px] font-bold py-1.5 px-6 rounded-full tracking-wider shadow-lg flex items-center gap-1.5 z-10 whitespace-nowrap animate-[zoomIn_0.5s_ease-out_forwards]">
              <Sparkles size={13} className="animate-spin duration-1000" />
              <span>98% 和拍契合</span>
            </div>

            {/* Dynamic visual connect flow - Overlapping Avatars */}
            <div className="flex items-center justify-center relative w-full select-none overflow-visible my-10">
              {/* Partner (Left, behind) */}
              <div className="relative z-10 transition-all duration-300 animate-[avatarSlideLeft_2.5s_ease-out_forwards]">
                <div className="absolute inset-0 bg-needlework-green/30 rounded-full blur-xl animate-pulse"></div>
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNJy0oFEauwUcyR-sn0dqNblKbXvvG_csFBNKGTq51_EOMjANOQepSeCjhfIe-6u1-5ls4i7ABRkT5FWB5IQeyTY_VLetdbPTJrJBuqIsU1cv8KsE8BA4I-yRCuvFMWlk3IuPyXt11inIxpjlN371_g4ytjBsQhGSIcf0d3zZEn7K1f8CC7uFj0Hx0PR1xHTw1L6yPDaYWXKcgGjy6p6EPragj5rI_tFZXVZIPXrf-PwyT9GZWndWHquW8r6tQkIr9zxOuHIERS874" 
                  className="relative w-[86px] h-[86px] rounded-full border-4 border-white shadow-xl object-cover" 
                  alt="Partner" 
                />
                <span className="absolute -bottom-2 -left-1 bg-needlework-green text-white text-[10px] px-2.5 py-0.5 rounded-full font-bold shadow-md border border-white">绣友</span>
                {/* Hand popping from left avatar */}
                <div className="absolute top-1/2 left-[60%] -translate-y-1/2 z-40 origin-left">
                  <div className="animate-[handPopLeft_2.5s_ease-in-out_forwards]">
                    <Hand size={42} className="text-[#F1C27D] fill-[#FFDDAA] drop-shadow-xl" strokeWidth={1.5} />
                  </div>
                </div>
              </div>

              {/* Me (Right, front) */}
              <div className="relative z-20 transition-all duration-300 animate-[avatarSlideRight_2.5s_ease-out_forwards]">
                <div className="absolute inset-0 bg-silk-gold/30 rounded-full blur-xl animate-pulse delay-75"></div>
                <img 
                  src={MOCK_DATA.user.avatar} 
                  className="relative w-[86px] h-[86px] rounded-full border-4 border-white shadow-xl object-cover" 
                  alt="Me" 
                />
                <span className="absolute -bottom-2 -right-1 bg-silk-gold text-white text-[10px] px-2.5 py-0.5 rounded-full font-bold shadow-md border border-white">我</span>
                {/* Hand popping from right avatar */}
                <div className="absolute top-1/2 right-[60%] -translate-y-1/2 z-40 origin-right">
                  <div className="animate-[handPopRight_2.5s_ease-in-out_forwards]">
                    <Hand size={42} className="text-[#F1C27D] fill-[#FFDDAA] drop-shadow-xl" strokeWidth={1.5} />
                  </div>
                </div>
              </div>
              
              {/* Clap Impact Sparkles */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none">
                 <div className="animate-[clapImpact_2.5s_ease-out_forwards]">
                   <Sparkle size={64} className="text-[#ff9d00] fill-[#fde047] drop-shadow-2xl" strokeWidth={1} />
                 </div>
              </div>

              {/* Center Match Sparkle Heart removed */}
            </div>

          </div>

        </main>
      )}

      {/* EDIT INTENT OVERLAY PAGE */}
      {editingIntent && (
        <div className="absolute inset-x-0 bottom-0 top-0 bg-[#FCF8F5] z-[40] flex flex-col animate-[slideInRight_0.3s_ease-out_1]">
          <header className="px-4 py-3 flex justify-between items-center bg-white border-b border-orange-100/50 shadow-sm">
            <button 
              onClick={() => setEditingIntent(false)}
              className="p-1.5 hover:bg-[#FAF2EE] rounded-lg transition-colors text-[#5A413B] active:scale-90"
            >
              <ArrowLeft size={18} />
            </button>
            <h1 className="font-bold text-sm text-[#5A413B] tracking-wide">调整我的对谈意向</h1>
            <button 
              onClick={handleSaveIntent}
              className="bg-lychee-red text-white px-3.5 py-1.5 rounded-lg text-xs font-bold shadow-md hover:opacity-95 transition-all active:scale-95"
            >
              保存
            </button>
          </header>
          
          <main className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
            <div className="bg-white rounded-xl p-4 border border-[#FBEAD4] shadow-sm space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-[#5A413B] block">我的个性意向宣言</label>
                <span className="text-[10px] text-[#CDA16A] font-semibold bg-[#FAF2EE] px-2 py-0.5 rounded-full border border-[#EDE1D9]">
                  广播中 📡
                </span>
              </div>
              <textarea
                value={intentInput}
                onChange={(e) => setIntentInput(e.target.value)}
                placeholder="请输入您期望在这个茶歇会场与大家探讨、切磋什么刺绣想法..."
                className="w-full h-28 p-3 bg-[#FAF7F5] border border-[#E9DDD7] rounded-xl text-xs text-on-surface focus:outline-none focus:border-lychee-red resize-none leading-relaxed transition-all focus:ring-1 focus:ring-lychee-red"
                maxLength={100}
              />
              <div className="text-right text-[10px] text-text-placeholder font-mono">
                {intentInput.length}/100 字
              </div>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-bold text-[#5A413B] px-1 flex items-center gap-1">
                <Sparkles size={12} className="text-[#CDA16A]" />
                <span>推荐高人气广绣对谈意向</span>
              </h3>
              
              <div className="space-y-2">
                {PRESET_INTENTS.map((preset, idx) => (
                  <button
                    key={idx}
                    onClick={() => setIntentInput(preset)}
                    className="w-full text-left p-3.5 rounded-xl text-xs bg-white border border-[#FDE5DC]/50 hover:border-[#F9D9CF] hover:bg-[#FFFBF9] text-[#5A413B] transition-all leading-snug flex items-start gap-2.5 active:scale-[0.99] shadow-sm"
                  >
                    <span className="mt-0.5 text-[#CDA16A] text-sm">🪡</span>
                    <span className="font-semibold text-[11px]">{preset}</span>
                  </button>
                ))}
              </div>
            </div>
          </main>
        </div>
      )}

      {/* EDIT TAGS OVERLAY PAGE WITH STRUCTURED PRESETS LIBRARY */}
      {editingTags && (
        <div className="absolute inset-x-0 bottom-0 top-0 bg-[#FCF8F5] z-[40] flex flex-col animate-[slideInRight_0.3s_ease-out_1]">
          <header className="px-4 py-3 flex justify-between items-center bg-white border-b border-orange-100/50 shadow-sm relative z-10">
            <button 
              onClick={() => setEditingTags(false)}
              className="p-1.5 hover:bg-[#FAF2EE] rounded-lg transition-colors text-[#5A413B] active:scale-90"
            >
              <ArrowLeft size={18} />
            </button>
            <h1 className="font-bold text-sm text-[#5A413B] tracking-wide">定制我的和拍标签</h1>
            <button 
              onClick={handleSaveTags}
              className="bg-lychee-red text-white px-3.5 py-1.5 rounded-lg text-xs font-bold shadow-md hover:opacity-95 transition-all active:scale-95"
            >
              确认
            </button>
          </header>

          <main className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
            {/* Quick entry for Custom tags */}
            <div className="bg-white rounded-xl p-3 border border-[#FBEAD4] shadow-sm">
              <label className="text-[11px] font-bold text-[#5A413B] mb-2 block">手动添加个性标签</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  placeholder="输入自定义，如：双面异色绣"
                  className="flex-1 px-3 py-1.8 bg-[#FAF7F5] border border-[#E9DDD7] rounded-lg text-xs focus:outline-none focus:border-lychee-red"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleAppendCustomTag();
                    }
                  }}
                />
                <button
                  onClick={handleAppendCustomTag}
                  className="bg-silk-gold text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm hover:opacity-90 flex items-center justify-center gap-1 transition-all active:scale-95 flex-shrink-0"
                >
                  <Plus size={13} />
                  <span>添加</span>
                </button>
              </div>
            </div>

            {/* Tags preview box */}
            <div className="bg-white rounded-xl p-4 border border-[#FBEAD4] shadow-sm space-y-2.5">
              <div className="flex justify-between items-center">
                <h3 className="text-xs font-bold text-[#5A413B]">已绑定的匹配共鸣标签 ({tagsTemp.length}/6)</h3>
                <span className="text-[9.5px] text-text-secondary">用作刺绣电波契合度运算</span>
              </div>
              {tagsTemp.length === 0 ? (
                <div className="text-[10.5px] text-text-placeholder italic py-3 text-center bg-[#FAF7F5] rounded-xl border border-dashed border-[#E9DDD7]">
                  😔 尚未添加任何标签，请从下方选择或自定义输入
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {tagsTemp.map((tag, idx) => (
                    <span 
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold bg-[#FFF7F5] border border-[#FBEAD4] text-lychee-red shadow-sm animate-[zoomIn_0.2s_ease_1]"
                    >
                      <span>{tag}</span>
                      <button 
                        onClick={() => handleRemoveTempTag(tag)}
                        className="w-4 h-4 rounded-full bg-lychee-red/10 text-lychee-red flex items-center justify-center hover:bg-lychee-red hover:text-white transition-all text-[10px] font-bold"
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Categorized Library */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-[#5A413B] px-1 flex items-center gap-1">
                <Sparkles size={12} className="text-[#CDA16A]" />
                <span>推荐刺绣主题标签库</span>
              </h3>

              {Object.entries(PRESET_TAG_GROUPS).map(([category, labels]) => (
                <div key={category} className="bg-white rounded-xl p-4 border border-orange-100/50 shadow-sm space-y-2.5">
                  <h4 className="text-xs font-bold text-[#CDA16A] border-b border-[#FAF2EE] pb-1.5">{category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {labels.map((label) => {
                      const isSelected = tagsTemp.includes(label);
                      return (
                        <button
                          key={label}
                          onClick={() => handleToggleTempTag(label)}
                          className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold transition-all border flex items-center gap-1 ${
                            isSelected
                              ? 'bg-[#EBF7F2] border-[#A8DEC8] text-[#2D7A58] font-bold shadow-sm'
                              : 'bg-[#FAF7F5] border-[#E9DDD7] text-[#5A413B] hover:bg-[#F2E5DE]/40'
                          }`}
                        >
                          <span>{label}</span>
                          {isSelected && <Check size={11} className="text-[#2D7A58]" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </main>
        </div>
      )}

    </div>
  );
}
