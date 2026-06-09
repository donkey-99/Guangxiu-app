import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, User, RefreshCw, Smile, Plus, Send, X, Copy, QrCode, Phone, Image, Camera, File, MapPin, Check } from 'lucide-react';
import { MOCK_DATA } from '../data';

const ICEBREAKERS = [
  "如果您可以穿越到古代，您最想亲眼目睹哪种刺绣技艺的诞生？",
  "对于广绣中常用的'水路'技法，您有什么独特的心得吗？",
  "最近有没有看到让人眼前一亮的非遗跨界合作项目？"
];

interface ChatMessage {
  id: string;
  sender: 'me' | 'partner' | 'system';
  type: 'text' | 'icebreaker';
  text?: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: '1',
    sender: 'partner',
    type: 'text',
    text: '你好！看到你也对广绣感兴趣，真是太巧了。最近有在创作什么作品吗？'
  },
  {
    id: '2',
    sender: 'me',
    type: 'text',
    text: '你好！我是一名设计师，最近正在尝试把广绣的纹样融入到现代家居装饰中。觉得很有意思。'
  },
  {
    id: '3',
    sender: 'system',
    type: 'icebreaker'
  },
  {
    id: '4',
    sender: 'partner',
    type: 'text',
    text: '这个想法太棒了！现代与传统的结合一直是我想探索的。我手里刚好有些丝线样板，如果你需要参考的话可以发给你看看。'
  }
];

export default function Chat({ onBack, partner = 'other' }: { onBack: () => void, partner?: 'master' | 'other' }) {
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(partner === 'master' ? [
    {
        id: '1',
        sender: 'partner',
        type: 'text',
        text: '期待看到你的作品突破，构图还可以更加大胆一些。'
    }
  ] : INITIAL_MESSAGES);
  const [showTopics, setShowTopics] = useState(false);
  const [showWechat, setShowWechat] = useState(false);
  const [showAttachment, setShowAttachment] = useState(false);
  const [currentIcebreaker, setCurrentIcebreaker] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'me',
      type: 'text',
      text: inputText.trim()
    };
    
    setMessages([...messages, newMessage]);
    setInputText('');
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('已复制: ' + text); // Replace with your toast if available
  };

  const handleTopicSelect = (topic: string) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'me',
      type: 'text',
      text: topic
    };
    setMessages([...messages, newMessage]);
    setShowTopics(false);
  };

  return (
    <div className="flex flex-col h-full bg-[#FAFAFA] relative">
      <header className="px-4 py-3 flex justify-between items-center bg-white sticky top-0 z-10">
        <button onClick={onBack} className="flex items-center gap-1 active:opacity-80">
          <ArrowLeft size={22} className="text-[#5A413B]" />
          <span className="font-bold text-base text-[#D14936]">{partner === 'master' ? '大师点评' : '和·拍'}</span>
        </button>
        <button className="text-[#5A413B] active:opacity-80">
           <User size={22} />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-3 space-y-4 no-scrollbar pb-6 relative w-full">
        
        {/* Match Header Section */}
        {partner !== 'master' && (
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#FBEAD4] mb-2 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                 <div className="flex items-center -space-x-3">
                    <img src={MOCK_DATA.user.avatar} alt="Me" className="w-[42px] h-[42px] rounded-full border-[2.5px] border-white shadow-sm object-cover relative z-20" />
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNJy0oFEauwUcyR-sn0dqNblKbXvvG_csFBNKGTq51_EOMjANOQepSeCjhfIe-6u1-5ls4i7ABRkT5FWB5IQeyTY_VLetdbPTJrJBuqIsU1cv8KsE8BA4I-yRCuvFMWlk3IuPyXt11inIxpjlN371_g4ytjBsQhGSIcf0d3zZEn7K1f8CC7uFj0Hx0PR1xHTw1L6yPDaYWXKcgGjy6p6EPragj5rI_tFZXVZIPXrf-PwyT9GZWndWHquW8r6tQkIr9zxOuHIERS874" alt="Partner" className="w-[42px] h-[42px] rounded-full border-[2.5px] border-white shadow-sm object-cover relative z-10" />
                 </div>
                 <div className="flex flex-col">
                   <span className="text-sm font-bold text-[#5A413B]">林苏芳 <span className="text-[#CDA16A] font-bold text-xs mx-0.5">&</span> 陈晓东</span>
                   <span className="text-[10px] text-[#A68F89] mt-0.5">刚刚匹配成功</span>
                 </div>
              </div>
              <div className="bg-[#FFF5F0] text-[#5A413B] px-3 py-1 rounded-full shadow-sm border border-[#FDE5DC] flex items-center gap-1.5">
                 <span className="text-[#CDA16A] text-[10px] font-bold">茶歇时间</span>
                 <span className="font-bold font-mono text-[#D14936] text-xs">04:00</span>
              </div>
            </div>
            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#FBEAD4]/50 to-transparent my-0.5"></div>
            <div className="flex flex-col gap-2 mt-0.5">
              <span className="text-[11px] text-[#A68F89] font-medium flex items-center justify-center gap-1"><span className="w-8 h-[1px] bg-[#FBEAD4]"></span> 你们都喜欢 <span className="w-8 h-[1px] bg-[#FBEAD4]"></span></span>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <div className="text-[10.5px] text-white flex items-center gap-1.5 font-bold bg-gradient-to-r from-[#D14936] to-[#E97666] px-3 py-1 rounded-full shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                  广绣
                </div>
                <div className="text-[10.5px] text-[#D14936] flex items-center gap-1 font-bold bg-[#FFFDF5] border border-[#FBEAD4] px-3 py-1 rounded-full shadow-sm">
                  传统手工
                </div>
                <div className="text-[10.5px] text-[#CDA16A] flex items-center gap-1 font-bold bg-[#FFFDF5] border border-[#FBEAD4] px-3 py-1 rounded-full shadow-sm">
                  文创跨界设计
                </div>
              </div>
            </div>
          </div>
        )}

        {/* System Divider */}
        <div className="flex justify-center my-6">
          <span className="bg-[#F6EBE7] text-[#A68F89] text-[10.5px] px-4 py-1.5 rounded-full font-medium shadow-sm">
            匹配成功，请在尽情的聊天吧
          </span>
        </div>

        {messages.map((msg) => {
          if (msg.type === 'icebreaker') {
            return (
              <div key={msg.id} className="my-6">
                <div className="bg-gradient-to-br from-[#FFFBF9] to-[#FFFFFF] border border-[#FBEAD4] rounded-2xl p-4 shadow-sm relative overflow-hidden">
                  <div className="flex flex-col items-center text-center">
                    <div className="text-[#CDA16A] mb-2 flex justify-center">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="drop-shadow-sm">
                        <path d="M12 2l2.4 7.6H22l-6.2 4.6 2.4 7.6-6.2-4.6-6.2 4.6 2.4-7.6-6.2-4.6h7.6L12 2z" fill="#CDA16A" stroke="#FFF" strokeWidth="1"/>
                        <circle cx="18" cy="6" r="1.5" fill="#CDA16A" />
                        <circle cx="5" cy="8" r="1" fill="#CDA16A" />
                      </svg>
                    </div>
                    <p className="text-[12px] text-[#CDA16A] font-semibold leading-relaxed mb-3 px-4 whitespace-pre-wrap text-left">
                      破冰话题：{ICEBREAKERS[currentIcebreaker]}
                    </p>
                    <button 
                      onClick={() => setCurrentIcebreaker((prev) => (prev + 1) % ICEBREAKERS.length)}
                      className="flex items-center gap-1.5 text-[11px] text-[#D14936] font-bold active:opacity-70 transition-opacity"
                    >
                      换一个话题 <RefreshCw size={12} className="stroke-[2.5]" />
                    </button>
                  </div>
                </div>
              </div>
            );
          }

          if (msg.sender === 'me') {
            return (
              <div key={msg.id} className="flex gap-2.5 flex-row-reverse mt-5">
                <img src={MOCK_DATA.user.avatar} alt="My Avatar" className="w-9 h-9 rounded-full object-cover shadow-sm flex-shrink-0" />
                <div className="bg-[#D14936] text-white rounded-2xl rounded-tr-sm p-3.5 shadow-sm max-w-[78%]">
                   <p className="text-[13.5px] leading-relaxed tracking-wide whitespace-pre-wrap text-left">
                     {msg.text}
                   </p>
                </div>
              </div>
            );
          }

          if (msg.sender === 'partner') {
            return (
              <div key={msg.id} className="flex gap-2.5 mt-5">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNJy0oFEauwUcyR-sn0dqNblKbXvvG_csFBNKGTq51_EOMjANOQepSeCjhfIe-6u1-5ls4i7ABRkT5FWB5IQeyTY_VLetdbPTJrJBuqIsU1cv8KsE8BA4I-yRCuvFMWlk3IuPyXt11inIxpjlN371_g4ytjBsQhGSIcf0d3zZEn7K1f8CC7uFj0Hx0PR1xHTw1L6yPDaYWXKcgGjy6p6EPragj5rI_tFZXVZIPXrf-PwyT9GZWndWHquW8r6tQkIr9zxOuHIERS874" alt="Avatar" className="w-9 h-9 rounded-full object-cover shadow-sm flex-shrink-0" />
                <div className="bg-[#EDEDED] border border-transparent rounded-2xl rounded-tl-sm p-3.5 shadow-sm max-w-[78%]">
                  <p className="text-[13.5px] text-[#333333] leading-relaxed tracking-wide whitespace-pre-wrap text-left">
                    {msg.text}
                  </p>
                </div>
              </div>
            );
          }
          return null;
        })}

        <div ref={messagesEndRef} />

      </main>

      {/* Input Action Bar & Chat Bar container */}
      <div className="bg-white border-t border-[#F5E6E3] flex flex-col z-20 mt-auto flex-shrink-0 relative">
        
        {/* Helper Action Row */}
        <div className="flex items-center justify-between px-3 pt-2 pb-1 gap-2">
            <button 
              onClick={() => {
                setShowTopics(!showTopics);
                setShowWechat(false);
                setShowAttachment(false);
              }}
              className="flex-1 bg-[#FFFDF5] border border-[#FBEAD4] text-[#CDA16A] py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1 shadow-sm active:scale-95 transition-transform"
            >
               <span role="img" aria-label="topic">💡</span> 话题
            </button>
            <button 
              onClick={() => {
                setShowWechat(!showWechat);
                setShowTopics(false);
                setShowAttachment(false);
              }}
              className="flex-1 bg-white border border-[#E9DDD7] text-[#5A413B] py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1 shadow-sm active:scale-95 transition-transform"
            >
               <span role="img" aria-label="wechat" className="text-[14px]">⚏</span> 交换微信
            </button>
            <button 
              onClick={() => {
                setShowAttachment(!showAttachment);
                setShowTopics(false);
                setShowWechat(false);
              }}
              className="w-10 h-9 bg-white border border-[#E9DDD7] text-[#5A413B] rounded-xl flex items-center justify-center shadow-sm active:scale-95 transition-transform flex-shrink-0"
            >
               <Plus size={20} />
            </button>
        </div>

        {/* Dynamic Panels */}
        {showTopics && (
          <div className="absolute bottom-full left-0 w-full bg-white border-t border-[#F5E6E3] shadow-lg p-3 z-30 transform transition-all rounded-t-2xl max-h-[40vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[#5A413B] font-bold text-sm">推荐破冰话题</span>
              <button onClick={() => setShowTopics(false)} className="text-[#A68F89]"><X size={18} /></button>
            </div>
            <div className="flex flex-col gap-2">
              {ICEBREAKERS.map((topic, i) => (
                <button 
                  key={i} 
                  onClick={() => handleTopicSelect(topic)}
                  className="text-left text-xs bg-[#FFFBF9] border border-[#FBEAD4] p-3 rounded-lg text-[#D14936] hover:bg-[#FFF5F0] transition-colors"
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        )}

        {showWechat && (
          <div className="absolute bottom-full left-0 w-full bg-white border-t border-[#F5E6E3] shadow-[0_-10px_20px_rgba(0,0,0,0.05)] p-4 z-30 rounded-t-2xl animate-[slideUp_0.3s_ease-out]">
             <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-[#5A413B] font-bold text-sm block">交换名片</span>
                <span className="text-[#A68F89] text-[10px] mt-1 block">分享你的联系方式给对方</span>
              </div>
              <button onClick={() => setShowWechat(false)} className="text-[#A68F89] bg-gray-100 p-1 rounded-full"><X size={16} /></button>
            </div>
            
            <div className="bg-[#FBF8F4] border border-[#F0E3D3] rounded-xl p-4 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="bg-white p-2 rounded-lg border border-[#F0E3D3] shadow-sm">
                  <QrCode size={36} className="text-[#5A413B]" />
                </div>
                <div className="flex-1">
                  <p className="text-[11px] text-[#A68F89] leading-none mb-1">微信账号</p>
                  <div className="flex items-center justify-between bg-white border border-[#F0E3D3] px-2 py-1.5 rounded-lg">
                    <span className="text-xs font-bold text-[#5A413B] font-mono">Suzi_GuangXiu_99</span>
                    <button onClick={() => handleCopy('Suzi_GuangXiu_99')} className="text-[#CDA16A]"><Copy size={14} /></button>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-white p-2 text-[#5A413B] rounded-lg border border-[#F0E3D3] shadow-sm">
                  <Phone size={24} />
                </div>
                <div className="flex-1">
                  <p className="text-[11px] text-[#A68F89] leading-none mb-1">电话号码</p>
                  <div className="flex items-center justify-between bg-white border border-[#F0E3D3] px-2 py-1.5 rounded-lg">
                    <span className="text-xs font-bold text-[#5A413B] font-mono">+86 138 0013 8000</span>
                    <button onClick={() => handleCopy('+86 138 0013 8000')} className="text-[#CDA16A]"><Copy size={14} /></button>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => {
                   const cardMessage: ChatMessage = {
                     id: Date.now().toString(),
                     sender: 'me',
                     type: 'text',
                     text: "你好，这是我的名片：\n微信号：Suzi_GuangXiu_99\n手机号码：+86 138 0013 8000"
                   };
                   setMessages([...messages, cardMessage]);
                   setShowWechat(false);
                }}
                className="w-full mt-2 bg-[#CDA16A] text-white font-bold py-2.5 rounded-xl shadow-md text-xs"
              >
                将名片发送给对方
              </button>
            </div>
          </div>
        )}

        {showAttachment && (
          <div className="absolute bottom-full left-0 w-full bg-white border-t border-[#F5E6E3] shadow-[0_-10px_20px_rgba(0,0,0,0.05)] p-5 z-30 rounded-t-2xl grid grid-cols-4 gap-4 animate-[slideUp_0.3s_ease-out]">
             <button className="flex flex-col items-center gap-2" onClick={() => setShowAttachment(false)}>
               <div className="w-12 h-12 bg-[#F5F5F5] rounded-2xl flex items-center justify-center text-[#5A413B] shadow-sm active:scale-95">
                 <Image size={24} strokeWidth={1.5} />
               </div>
               <span className="text-[11px] text-[#5A413B] font-medium">照片</span>
             </button>
             <button className="flex flex-col items-center gap-2" onClick={() => setShowAttachment(false)}>
               <div className="w-12 h-12 bg-[#F5F5F5] rounded-2xl flex items-center justify-center text-[#5A413B] shadow-sm active:scale-95">
                 <Camera size={24} strokeWidth={1.5} />
               </div>
               <span className="text-[11px] text-[#5A413B] font-medium">拍摄</span>
             </button>
             <button className="flex flex-col items-center gap-2" onClick={() => setShowAttachment(false)}>
               <div className="w-12 h-12 bg-[#F5F5F5] rounded-2xl flex items-center justify-center text-[#5A413B] shadow-sm active:scale-95">
                 <File size={24} strokeWidth={1.5} />
               </div>
               <span className="text-[11px] text-[#5A413B] font-medium">文件</span>
             </button>
             <button className="flex flex-col items-center gap-2" onClick={() => setShowAttachment(false)}>
               <div className="w-12 h-12 bg-[#F5F5F5] rounded-2xl flex items-center justify-center text-[#5A413B] shadow-sm active:scale-95">
                 <MapPin size={24} strokeWidth={1.5} />
               </div>
               <span className="text-[11px] text-[#5A413B] font-medium">位置</span>
             </button>
          </div>
        )}

        {/* Input Bar Row */}
        <div className="px-3 pt-3 pb-safe flex items-end gap-3 relative z-40 bg-white">
          <div className="flex-1 bg-[#F5F5F5] rounded-xl flex items-center px-3 py-2.5 min-h-[44px]">
            <input 
              type="text" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSend();
                }
              }}
              placeholder="聊点什么吧..." 
              className="flex-1 bg-transparent border-none outline-none text-sm text-[#333] placeholder:text-[#999] placeholder:font-medium"
            />
            <button className="text-[#999] active:opacity-80 ml-2">
               <Smile size={22} className="stroke-[1.5]" />
            </button>
          </div>
          <button 
            onClick={handleSend}
            className={`w-[44px] h-[44px] rounded-xl ${inputText.trim() ? "bg-[#D14936]" : "bg-[#D14936]/60"} text-white flex items-center justify-center flex-shrink-0 shadow-md active:scale-95 transition-transform`}
          >
            <Send size={18} className="ml-[-2px]" />
          </button>
        </div>

      </div>
    </div>
  );
}

