import { useState } from 'react';
import { ArrowLeft, Check, Camera, User, FileText, Sparkles, MessageCircle, Phone, QrCode, Mail, Hash, Image as ImageIcon } from 'lucide-react';
import { MOCK_DATA } from '../data';

const AVATAR_PRESETS = [
  {
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKhzGRPdTYSZgVNY8qd4sJ-T8K4mQy3nxKw7b5NoG-1yvwEDx-cLWfNAHJboSSpcJbFap9gqxlyHRdPCjYmrVHiIIY7lRhCcj26o37JaLfRJtWcdsimNSQsq2vpwhtj_zw5cm_gctuMR4g62OmIaLosc_ShLTWttKjy0NqU60gSV_v-D5AawkOa4sgNmDc3ru7JM71f8sIAaD7GU5C9pPcujqWwF3xgiPYNUtWUrlXVJQzEWX-MqQUZ1O3wRTjxr-1Z38g3nhDM2gH',
    label: '红绣之华',
  },
  {
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlAaqPcAJoW-2MogaMMO43yC8tSO7Eo9ZblcYIr7IDe_qobDjaSy0fWw6pD7AEIA8yqrKHODaT5-qN3h9ItM2QIPknkZBJZKe-aq7cBnrJ9SdqIHXvfUNe_KOOlfTveW7dok9SjDZbMgOX0Gu-WMqbwRI2RyOQxopMkeORnaV9m273OudjUcazk4DfVUq3dWTd6_bqaeH1TK1M9p6bidG69TicsCNlaDRMT5VSc-_GhQcIBiZdu5X5B--h9WeX2men2lwk64JTgtMy',
    label: '金线画荷',
  },
  {
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBp198dM5m1kP3XnRQkP4fUe5-P6TfGE9m5xR7C5_59b4eX225V8d5T8I297QxS8c5eM1yG6-9D3E64vTGE-e9cK3b2_D5R80W24o3t0w6K7R5h5Q0U-0w8u64A3Q4F9c2G7O8dJ4i6qG1F5e0k3y6d9B5H8K1r2p1l4n5t2y2k1d3Q6d7R4c2V3I1r2T',
    label: '青花瓷韵',
  },
  {
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCIZ7vHiYEVy9nutbhwwyQWQ7jYjAM017acq9OqMsArFj5kA1nGVh1MIeRKXZmXl04GOZxVSC4mvzMbIdskAo0CUsgWPqDXoYyMiU_-ch2pXgoBr_s-vdiP3MvNkW7E3UuqUWibNUZR6lLMcxqNmNPG4zc9daHJZAPeq7IbMT2zgC27OD_IWXQ7k7OXp49BbTd3YixZSjmjISIoUo9RRMi699TNq41xhAK4Uu_zb_mVAXoM3NtXcs2D0xmYupxpynOxj4PevbsfTtqG',
    label: '粤秀新声',
  }
];

export default function EditProfile({ onBack, onSaveComplete }: { onBack: () => void; onSaveComplete: () => void }) {
  const [name, setName] = useState(MOCK_DATA.user.name);
  const [tagline, setTagline] = useState(MOCK_DATA.user.tagline);
  const [selectedAvatar, setSelectedAvatar] = useState(MOCK_DATA.user.avatar);
  
  // New State for Contact Info
  const [wechatId, setWechatId] = useState('Suzi_GuangXiu_99');
  const [phone, setPhone] = useState('+86 138 0013 8000');
  const [email, setEmail] = useState('lin.sufang@example.com');
  const [qqNumber, setQqNumber] = useState('123456789');
  
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    // Directly mutate the MOCK_DATA object reference which is imported across other pages
    MOCK_DATA.user.name = name.trim() || MOCK_DATA.user.name;
    MOCK_DATA.user.tagline = tagline.trim() || MOCK_DATA.user.tagline;
    MOCK_DATA.user.avatar = selectedAvatar;

    setIsSaved(true);
    setTimeout(() => {
      onSaveComplete();
    }, 1000);
  };

  return (
    <div className="flex flex-col h-full bg-[#FFFBF9]">
      {/* Header */}
      <header className="px-4 py-3 flex items-center justify-between sticky top-0 z-10 bg-[#FFFBF9]/90 backdrop-blur-md border-b border-[#FBEAD4]/50">
        <button onClick={onBack} className="p-1.5 -ml-1.5 text-lychee-red hover:bg-[#FFF5F3] active:scale-95 transition-all rounded-full flex items-center justify-center focus:outline-none">
          <ArrowLeft size={22} />
        </button>
        <h1 className="font-semibold text-[16px] text-on-surface">修改个人资料</h1>
        <button 
          onClick={handleSave}
          className="text-[14px] font-bold text-[#D14936] hover:opacity-80 active:scale-95 transition-opacity focus:outline-none"
        >
          保存
        </button>
      </header>

      {/* Main Container */}
      <main className="flex-1 overflow-y-auto px-4 py-6 space-y-6 no-scrollbar pb-24">
        
        {/* Profile Avatar Selection Box */}
        <section className="flex flex-col items-center">
          <div className="relative group">
            <img 
              src={selectedAvatar} 
              alt="Avatar Select" 
              className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md transition-all duration-300"
            />
            <div className="absolute bottom-0 right-0 bg-[#D14936] text-white p-1.5 rounded-full shadow-md">
              <Camera size={12} />
            </div>
          </div>
          <span className="text-[12px] text-text-secondary mt-3 font-medium">推荐非遗画师头像</span>

          {/* Quick Avatar Grid Selection */}
          <div className="grid grid-cols-4 gap-3 mt-4 w-full px-2">
            {AVATAR_PRESETS.map((preset, index) => {
              const isSelected = selectedAvatar === preset.url;
              return (
                <button
                  key={index}
                  onClick={() => setSelectedAvatar(preset.url)}
                  className={`relative aspect-square rounded-full overflow-hidden border-2 transition-all duration-200 focus:outline-none ${
                    isSelected ? 'border-[#D14936] scale-105 shadow-sm' : 'border-[#FBEAD4]/40 hover:border-[#D14936]/40'
                  }`}
                  title={preset.label}
                >
                  <img src={preset.url} alt={preset.label} className="w-full h-full object-cover" />
                  {isSelected && (
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <Check size={14} className="text-white font-bold" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Inputs */}
        <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
          
          {/* Name Field */}
          <div className="space-y-2">
            <label className="text-[13px] font-bold text-[#5A413B] flex items-center gap-1.5 px-0.5">
              <User size={14} className="text-[#D14936]" />
              <span>画师昵称</span>
            </label>
            <div className="relative">
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={18}
                className="w-full bg-white border border-[#E9DDD7] rounded-xl px-4 py-3.5 text-[14.5px] text-[#333] shadow-sm focus:outline-none focus:border-[#D14936] focus:ring-1 focus:ring-[#D14936]/20 transition-all placeholder:text-[#A68F89]/60"
                placeholder="输写你的非遗昵称..."
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[11px] text-[#A68F89] font-mono">
                {name.length}/18
              </span>
            </div>
          </div>

          {/* Signature Tagline Field */}
          <div className="space-y-2">
            <label className="text-[13px] font-bold text-[#5A413B] flex items-center gap-1.5 px-0.5">
              <FileText size={14} className="text-[#D14936]" />
              <span>非遗寄语 / 个人签名</span>
            </label>
            <textarea 
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              rows={3}
              maxLength={60}
              className="w-full bg-white border border-[#E9DDD7] rounded-xl px-4 py-3.5 text-[14.5px] text-[#333] shadow-sm focus:outline-none focus:border-[#D14936] focus:ring-1 focus:ring-[#D14936]/20 transition-all placeholder:text-[#A68F89]/60 leading-relaxed resize-none"
              placeholder="介绍一下你的非遗创作理念或兴趣方向..."
            />
            <div className="text-right text-[11px] text-[#A68F89] font-mono pr-1 mt-1">
              {tagline.length}/60
            </div>
          </div>

          <hr className="border-[#F5E6E3] my-8" />

          {/* Contact Info Group */}
          <div className="space-y-5">
            <div className="px-0.5 mb-2">
              <h3 className="text-[15px] font-bold text-[#5A413B]">名片与联系方式</h3>
              <p className="text-[12px] text-[#A68F89] mt-0.5">在匹配和聊天中展示给互通好友的名片信息</p>
            </div>
            
            {/* Wechat Field */}
            <div className="space-y-2">
              <label className="text-[13px] font-bold text-[#5A413B] flex items-center gap-1.5 px-0.5">
                <MessageCircle size={14} className="text-[#07C160]" />
                <span>微信账号</span>
              </label>
              <input 
                type="text" 
                value={wechatId}
                onChange={(e) => setWechatId(e.target.value)}
                className="w-full bg-white border border-[#E9DDD7] rounded-xl px-4 py-3.5 text-[14.5px] text-[#333] shadow-sm focus:outline-none focus:border-[#07C160] focus:ring-1 focus:ring-[#07C160]/20 transition-all placeholder:text-[#A68F89]/60 font-mono"
                placeholder="请输入微信号"
              />
            </div>

            {/* Wechat QR Code Box */}
            <div className="space-y-2">
              <label className="text-[13px] font-bold text-[#5A413B] flex items-center gap-1.5 px-0.5">
                <QrCode size={14} className="text-[#07C160]" />
                <span>微信二维码 (可选)</span>
              </label>
              <div className="w-[104px] h-[104px] bg-white border-2 border-dashed border-[#E9DDD7] hover:border-[#07C160] hover:bg-[#F2FBF5] rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all text-[#A68F89] hover:text-[#07C160] shadow-sm">
                 <ImageIcon size={26} className="mb-1.5 opacity-80" />
                 <span className="text-[11px] font-semibold">上传二维码</span>
              </div>
            </div>

            {/* Phone Field */}
            <div className="space-y-2">
              <label className="text-[13px] font-bold text-[#5A413B] flex items-center gap-1.5 px-0.5">
                <Phone size={14} className="text-[#1296db]" />
                <span>手机号码</span>
              </label>
              <input 
                type="tel" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-white border border-[#E9DDD7] rounded-xl px-4 py-3.5 text-[14.5px] text-[#333] shadow-sm focus:outline-none focus:border-[#1296db] focus:ring-1 focus:ring-[#1296db]/20 transition-all placeholder:text-[#A68F89]/60 font-mono"
                placeholder="请输入手机号码"
              />
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <label className="text-[13px] font-bold text-[#5A413B] flex items-center gap-1.5 px-0.5">
                <Mail size={14} className="text-[#FDB62F]" />
                <span>邮箱地址</span>
              </label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white border border-[#E9DDD7] rounded-xl px-4 py-3.5 text-[14.5px] text-[#333] shadow-sm focus:outline-none focus:border-[#FDB62F] focus:ring-1 focus:ring-[#FDB62F]/20 transition-all placeholder:text-[#A68F89]/60 font-mono"
                placeholder="请输入邮箱地址"
              />
            </div>

            {/* QQ Field */}
            <div className="space-y-2">
              <label className="text-[13px] font-bold text-[#5A413B] flex items-center gap-1.5 px-0.5">
                <Hash size={14} className="text-[#1296db]" />
                <span>QQ 号码</span>
              </label>
              <input 
                type="text" 
                value={qqNumber}
                onChange={(e) => setQqNumber(e.target.value)}
                className="w-full bg-white border border-[#E9DDD7] rounded-xl px-4 py-3.5 text-[14.5px] text-[#333] shadow-sm focus:outline-none focus:border-[#1296db] focus:ring-1 focus:ring-[#1296db]/20 transition-all placeholder:text-[#A68F89]/60 font-mono"
                placeholder="请输入QQ号码"
              />
            </div>
            
          </div>

        </form>

        {/* Informational tip */}
        <div className="p-4 bg-[#FFF8F0] border border-[#FBEAD4] rounded-xl flex gap-2.5 items-start">
          <Sparkles size={16} className="text-[#D14936] flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-[12.5px] font-bold text-on-surface">刺绣艺术家身份说明</h4>
            <p className="text-[11.5px] text-text-secondary leading-normal">此个人签名及昵称将会在你的作品详情页、参会足迹画廊以及向其他非遗创作者展示的推荐匹配卡片中同步生效。</p>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-4">
          <button
            onClick={handleSave}
            className="w-full bg-[#D14936] hover:bg-[#B33524] text-white py-3.5 rounded-xl font-semibold text-[14.5px] shadow-[0_4px_12px_rgba(209,73,54,0.15)] active:scale-[0.99] transition-all flex items-center justify-center gap-1.5 focus:outline-none"
          >
            <span>保存修改</span>
          </button>
        </div>

      </main>

      {/* Success Modal/Toast overlay */}
      {isSaved && (
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px] z-50 flex items-center justify-center transition-opacity duration-300">
          <div className="bg-white rounded-2xl p-6 flex flex-col items-center justify-center max-w-[260px] shadow-2xl border border-gray-100 text-center animate-in fade-in zoom-in-95 duration-200">
            <div className="w-12 h-12 bg-green-50 text-green-500 rounded-full flex items-center justify-center mb-3">
              <Check size={24} className="stroke-[3]" />
            </div>
            <h3 className="font-bold text-on-surface text-[15px]">修改成功</h3>
            <p className="text-[12px] text-text-secondary mt-1">你的非遗身份卡片已全新升级</p>
          </div>
        </div>
      )}
    </div>
  );
}
