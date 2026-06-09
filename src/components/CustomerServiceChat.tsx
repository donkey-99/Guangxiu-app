import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send, Sparkles, Smile, RefreshCw, Phone, HeartHandshake } from 'lucide-react';

interface Message {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  time: string;
}

interface CustomerServiceChatProps {
  currentTitle: string;
  currentLocation: string;
  onClose: () => void;
}

const FAQ_TEMPLATES = [
  { q: '如何前往研学地点？', aKey: 'route' },
  { q: '新手完全没有刺绣基础可以学吗？', aKey: 'beginner' },
  { q: '可以带小朋友旁听/同行吗？', aKey: 'kids' },
  { q: '活动需要自己带工具吗？衣着有什么要求？', aKey: 'notes' },
];

export default function CustomerServiceChat({ currentTitle, currentLocation, onClose }: CustomerServiceChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: `午安，贵宾！我是您的广绣专属顾问小助手【绣锦儿】。🌸\n很高兴为您服务！看到您已经预约了《${currentTitle}》，我们将于陈家祠粤绣研学座或指定的【${currentLocation}】现场为您准备顶级的桑蚕丝线及定制绣架。\n\n关于这场非遗刺绣学习之旅，您有任何疑问吗？可以点击下方快捷问题，或者直接输入文字与我沟通。`,
      time: '刚刚'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const triggerReply = (userQuery: string, key?: string) => {
    setIsTyping(true);
    
    // Simulate natural typing delay
    setTimeout(() => {
      let replyText = '';
      
      const qLower = userQuery.toLowerCase();
      
      if (key === 'route' || qLower.includes('去') || qLower.includes('到') || qLower.includes('路') || qLower.includes('交通') || qLower.includes('开车')) {
        replyText = `📍 关于如何到达【${currentLocation}】：\n\n1. 地铁出行（推荐）：可乘坐地铁1号线至陈家祠站，从D出口出来后步行约3分钟即可直接看到我们的非遗特展广绣红番幡，有专人接待领位。\n2. 公交/打车：可定位至陈家祠西侧广场，附近有充足的高峰停车场，但建议您提前10分钟出行哦。`;
      } else if (key === 'beginner' || qLower.includes('零基础') || qLower.includes('不会') || qLower.includes('难') || qLower.includes('基础') || qLower.includes('新手')) {
        replyText = `✨ 完全不用担心哦！虽然广绣的“极理劈线”和“荔枝红”针法独步天下，但本场研学《${currentTitle}》针对的就是零起步的刺绣同好。\n\n我们的导师会准备特制的高韧性真丝线，不容易断且易引针。大师也会一针一线为您领路劈理。您一定能完成并带走一幅极其精致的广绣扇面作为传家作！`;
      } else if (key === 'kids' || qLower.includes('小') || qLower.includes('孩子') || qLower.includes('同伴') || qLower.includes('朋友') || qLower.includes('带人')) {
        replyText = `👥 关于多带人或小朋友旁听：\n\n由于刺绣研学极其考验气定神闲，且席位配备的高一米落地式松木绣架极占场地空间，为了保障每位同好的体验深度，现场需要“一人一券一席”哦。若您带着小朋友，欢迎在小程序内选定我们的“非遗亲子双人专席”，或者在改签页面中增加席位数。`;
      } else if (key === 'notes' || qLower.includes('怎么穿') || qLower.includes('穿') || qLower.includes('注意') || qLower.includes('准备')) {
        replyText = `🧥 入场温馨提示：\n\n1. 衣着衣物：建议穿着轻便舒适的衣物，尽量避免袖口带有蕾丝、金属链条或长流苏，以免不小心剐蹭到绣架上的高贵真丝蚕线。\n2. 无需自备工具：我们已为您精心备好不锈钢劈针、纯蚕丝彩线包、松木绷架与红茶小点心，祝您在此度过闲适清雅的茶歇时光！`;
      } else {
        replyText = `收到您的提问啦！关于《${currentTitle}》的细节，我已记录并交由该场次的工坊负责人老师直接跟进。一般3分钟内我们的老师就会通过此聊天对话框继续回复由多席、红茶规格或线理的问题，如情况紧急可以致电我们的官方专属热线：400-8809-6600（非遗广绣馆专线）。请保持气定神闲，期待与您的雅聚！🏮`;
      }

      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        sender: 'assistant',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setIsTyping(false);
    }, 1200);
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;
    
    const userMsgText = inputValue.trim();
    const newMsg: Message = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: userMsgText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMsg]);
    setInputValue('');
    triggerReply(userMsgText);
  };

  const handleFAQClick = (faq: typeof FAQ_TEMPLATES[0]) => {
    const newMsg: Message = {
      id: `u-faq-${Date.now()}`,
      sender: 'user',
      text: faq.q,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages(prev => [...prev, newMsg]);
    triggerReply(faq.q, faq.aKey);
  };

  return (
    <div className="flex flex-col h-full bg-[#FCFBF9] select-none relative font-sans">
      
      {/* Concierge Header */}
      <header className="px-4 py-3 flex justify-between items-center bg-white border-b border-[#F5E6E3] sticky top-0 z-10 shadow-xs">
        <button onClick={onClose} className="p-1 -ml-1 text-[#5A413B] active:opacity-60 focus:outline-none">
          <ArrowLeft size={22} />
        </button>
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-extrabold text-sm text-[#5A413B]">非遗广绣小智客服 【绣锦儿】</span>
          </div>
          <span className="text-[10px] text-[#A68F89] mt-0.5">为您提供私董级研学管家服务</span>
        </div>
        <a href="tel:40088096600" className="p-1 text-[#D14936] active:opacity-60 bg-[#FFF5F0] rounded-full">
          <Phone size={18} />
        </a>
      </header>

      {/* Message Stream */}
      <main className="flex-1 overflow-y-auto px-4 py-4 space-y-4 no-scrollbar pb-10">
        
        {/* Support welcome card banner */}
        <div className="bg-white rounded-2xl p-4 shadow-xs border border-[#FBEAD4] mb-2 flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#FFF5F0] flex items-center justify-center text-[#D14936] border border-[#FDE5DC] flex-shrink-0">
             <HeartHandshake size={24} />
          </div>
          <div>
            <h4 className="text-xs font-bold text-[#5A413B]">非遗专属顾问已入驻接引</h4>
            <span className="text-[10px] text-[#A68F89] leading-relaxed block mt-0.5">
              为您精心预配置《{currentTitle}》线线绷架与非遗下午茶点心餐标。
            </span>
          </div>
        </div>

        {messages.map((msg) => {
          const isMe = msg.sender === 'user';
          return (
            <div key={msg.id} className={`flex gap-3 mt-4 ${isMe ? 'flex-row-reverse' : ''}`}>
              
              {/* Avatar */}
              {!isMe ? (
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D14936] to-[#E97666] shadow-sm text-white flex items-center justify-center font-bold text-xs flex-shrink-0 uppercase tracking-widest border border-white/80">
                  绣
                </div>
              ) : (
                <div className="w-10 h-10 rounded-full bg-[#CDA16A] text-white flex items-center justify-center shadow-sm font-bold text-xs flex-shrink-0 border border-white/80 uppercase">
                  宾
                </div>
              )}

              {/* Message Bubble */}
              <div className="flex flex-col max-w-[75%]">
                <div className={`p-3 rounded-2xl shadow-xs border ${
                  isMe 
                    ? 'bg-[#D14936] border-[#D14936] text-white rounded-tr-sm' 
                    : 'bg-white border-[#E9DDD7] text-[#3E2925] rounded-tl-sm'
                }`}>
                  <p className="text-[12.5px] leading-relaxed whitespace-pre-wrap text-left font-medium">
                    {msg.text}
                  </p>
                </div>
                <span className={`text-[9px] text-[#A68F89] mt-1 font-semibold ${isMe ? 'text-right' : 'text-left'}`}>
                  {msg.time}
                </span>
              </div>

            </div>
          );
        })}

        {/* Loading typing bubble */}
        {isTyping && (
          <div className="flex gap-3 mt-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D14936] to-[#E97666] text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
              绣
            </div>
            <div className="bg-white border border-[#E9DDD7] p-3 rounded-2xl rounded-tl-sm shadow-xs flex items-center gap-1.5 min-w-[60px]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#CDA16A] animate-bounce"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#CDA16A] animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#CDA16A] animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />

      </main>

      {/* Floating FAQ panel above input bar */}
      <div className="border-t border-[#F5E6E3] bg-white z-20 flex flex-col mt-auto flex-shrink-0 shadow-[0_-5px_15px_rgba(0,0,0,0.02)]">
        
        {/* Helper suggestions slide */}
        <div className="p-3 bg-[#FCFAF7] border-b border-[#F5E6E3]">
          <span className="text-[10px] uppercase font-bold text-[#CDA16A] flex items-center gap-1 mb-2">
            <Sparkles size={11} className="animate-spin" /> 点击快速咨询常见疑问
          </span>
          <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
            {FAQ_TEMPLATES.map((faq, i) => (
              <button 
                key={i}
                onClick={() => handleFAQClick(faq)}
                className="flex-shrink-0 bg-white border border-[#E9DDD7] hover:border-[#D14936] hover:bg-[#FFF5F0] text-[#5A413B] font-semibold text-xs px-3.5 py-1.5 rounded-full shadow-xs transition-colors focus:outline-none"
              >
                {faq.q}
              </button>
            ))}
          </div>
        </div>

        {/* Input bar and action */}
        <div className="px-3 pt-3 pb-safe flex items-center gap-3 relative z-30 bg-white">
          <div className="flex-1 bg-gray-50 border border-[#E9DDD7] rounded-xl flex items-center px-3 py-2">
            <input 
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSend();
                }
              }}
              placeholder="对小绣智说点什么..."
              className="flex-1 bg-transparent border-none outline-none text-xs text-[#3E2925] placeholder:text-[#A68F89] focus:ring-0"
            />
            <button className="text-[#A68F89] active:opacity-60 ml-1">
              <Smile size={18} />
            </button>
          </div>
          <button 
            onClick={handleSend}
            disabled={!inputValue.trim()}
            className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow-xs active:scale-95 transition-transform focus:outline-none ${
              inputValue.trim() ? 'bg-[#D14936] text-white' : 'bg-gray-100 text-gray-400'
            }`}
          >
            <Send size={14} />
          </button>
        </div>

      </div>

    </div>
  );
}
