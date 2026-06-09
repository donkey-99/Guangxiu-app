import { useState } from 'react';
import { ArrowLeft, ChevronDown, ChevronUp, MessageSquare, PhoneCall, Globe } from 'lucide-react';

interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export default function HelpSupport({ onBack, onNavigate }: { onBack: () => void, onNavigate?: (path: string) => void }) {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const faqs: FAQ[] = [
    {
      id: 1,
      question: '如何报名非遗广绣传承人手作体验活动？',
      answer: '你可以打开应用“首页”，在“精品体验”板块中浏览你最期待的课程。进入详情页面后，点击“立即报名”并选择日期与场次，即可在线完成确认与锁定。若已经有报名，可随时在“我的预约”中查询。'
    },
    {
      id: 2,
      question: '已经上传的作品如何邀请非遗大师点评？',
      answer: '你可以点击“消息”-“系统通知”中的大师点评入口、或者在“消息”下的“大师点评”模块进行查看。如果你需要申请一份全新的作品指引，可在稍后上传新的创作并触发“大师指点”选项。系统会根据你的标签自动为您匹配当下在线的国家级/省级传承人。'
    },
    {
      id: 3,
      question: '预约活动后如果行程冲突可以退改吗？',
      answer: '广绣体验预约成功后，在距离排课活动开始前24小时以上，你可以打开“我的预约”详情并申请免费无损退款。若距离活动开始已不足24小时，烦请直接通过底部“联系匠人”或“在线客服”按钮与主办方协商顺延场次。'
    },
    {
      id: 4,
      question: '如何获取广绣数字创新认证或纸质参展证书？',
      answer: '和·拍平台会在你成功核验并完整参会、或作品得到省级以上大师五星点评之后，自动在系统中生成对应的“非遗传承学员数字印章”，你可以点击保存为精美证书。如需邮寄纸质荣誉证书，可随时提供邮寄地址给客服经理。'
    }
  ];

  const handleToggle = (id: number) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <div className="flex flex-col h-full bg-[#FFFBF9]">
      {/* Header */}
      <header className="px-4 py-3 flex items-center bg-[#FFFBF9]/90 backdrop-blur sticky top-0 z-10 border-b border-border-default/50">
        <button onClick={onBack} className="p-1 -ml-1 text-on-surface active:opacity-80">
          <ArrowLeft size={24} />
        </button>
        <h1 className="font-semibold text-lg text-on-surface absolute left-1/2 -translate-x-1/2">帮助与客服</h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-6 pb-28">
        
        {/* Contact Quick Links */}
        <section className="space-y-3">
          <h3 className="text-sm font-bold text-on-surface flex items-center gap-2">
            <span className="w-1 h-3.5 bg-lychee-red rounded-sm"></span>
            快速联系客服
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => onNavigate?.('chat')}
              className="bg-white rounded-xl p-4 border border-[#FBEAD4] hover:bg-[#FFF8F0] active:opacity-95 transition-all text-left flex flex-col items-start gap-1 shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
            >
              <MessageSquare size={20} className="text-[#D14936]" />
              <p className="text-[13.5px] font-bold text-on-surface mt-2">在线客服</p>
              <p className="text-[10px] text-text-secondary">非遗学术顾问 实时解惑</p>
            </button>
            <a 
              href="tel:400-888-9999"
              className="bg-white rounded-xl p-4 border border-[#FBEAD4] hover:bg-[#FFF8F0] active:opacity-95 transition-all text-left flex flex-col items-start gap-1 shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
            >
              <PhoneCall size={20} className="text-[#C49B45]" />
              <p className="text-[13.5px] font-bold text-on-surface mt-2 font-mono">400-888-9999</p>
              <p className="text-[10px] text-text-secondary">24h 传承热线直达</p>
            </a>
          </div>
        </section>

        {/* FAQs */}
        <section className="space-y-3">
          <h3 className="text-sm font-bold text-on-surface flex items-center gap-2">
            <span className="w-1 h-3.5 bg-lychee-red rounded-sm"></span>
            常见问题解答
          </h3>
          <div className="bg-white rounded-xl shadow-[0_2px_12px_rgba(0,0,0,0.02)] border border-border-default/60 divide-y divide-border-default/40 overflow-hidden">
            {faqs.map((faq) => {
              const isExpanded = expandedId === faq.id;
              return (
                <div key={faq.id} className="transition-all">
                  <button
                    onClick={() => handleToggle(faq.id)}
                    className="w-full text-left p-4 flex justify-between items-center bg-white hover:bg-[#FFFBF9]/80 transition-colors"
                  >
                    <span className="text-[13.5px] font-medium text-on-surface pr-4 leading-snug">
                      {faq.question}
                    </span>
                    {isExpanded ? (
                      <ChevronUp size={16} className="text-lychee-red flex-shrink-0" />
                    ) : (
                      <ChevronDown size={16} className="text-text-placeholder flex-shrink-0" />
                    )}
                  </button>
                  {isExpanded && (
                    <div className="px-4 pb-4 bg-[#FFFDFB]">
                      <div className="border-t border-dashed border-[#F5DFCD]/50 pt-3">
                        <p className="text-[12.5px] text-on-surface-variant leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Social channels / Footer info */}
        <section className="bg-[#FFF8F0] rounded-xl p-4 border border-[#FBEAD4]">
          <div className="flex items-start gap-3">
            <Globe size={18} className="text-[#C49B45] mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs font-bold text-on-surface">官方联合承办平台</p>
              <p className="text-[10.5px] text-text-secondary mt-1 leading-relaxed">
                由广东省非物质文化遗产数字博物馆、广州大剧院及和·拍民间刺绣协会学术监制。
              </p>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
