import React, { useState } from 'react';
import { ArrowLeft, Clock, MapPin, User, ChevronRight, MessageSquare, CalendarCheck } from 'lucide-react';
import regeneratedImage from '../assets/images/regenerated_image_1780992240705.png';

interface ExperienceDetailItem {
  id: string | number;
  title: string;
  tag: string;
  distance: string;
  price: string;
  duration: string;
  teacher: string;
  teacherTitle: string;
  teacherDesc: string;
  teacherAvatar: string;
  locationName: string;
  locationAddress: string;
  image: string;
  intro: string;
  highlightedTeacher: string;
  highlightedNeedlework: string;
}

const EXPERIENCES_MAP: Record<string, ExperienceDetailItem> = {
  "1": {
    id: "1",
    title: "牡丹平绣进阶",
    tag: "大师班",
    distance: "2.5km",
    price: "¥320",
    duration: "4小时",
    teacher: "林雅君",
    teacherTitle: "省级非物质文化遗产项目代表性传承人",
    teacherDesc: "从艺四十余载，擅长写实丝绣...",
    teacherAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDlAaqPcAJoW-2MogaMMO43yC8tSO7Eo9ZblcYIr7IDe_qobDjaSy0fWw6pD7AEIA8yqrKHODaT5-qN3h9ItM2QIPknkZBJZKe-aq7cBnrJ9SdqIHXvfUNe_KOOlfTveW7dok9SjDZbMgOX0Gu-WMqbwRI2RyOQxopMkeORnaV9m273OudjUcazk4DfVUq3dWTd6_bqaeH1TK1M9p6bidG69TicsCNlaDRMT5VSc-_GhQcIBiZdu5X5B--h9WeX2men2lwk64JTgtMy",
    locationName: "越秀区非遗展示中心",
    locationAddress: "广州市越秀区西湖路号",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBh1bDK8Bg82c3j4Nb7_A-QD525oK44IKABqtpuBQGhls7zNNv4xwl41IOscQH2txkv-OTov4lWikxrXqvlSG-fcXrwIlCDRau2_q3eqMQgEc1PGscCBRRpf8t_nCzSpbfqJ-p8n6MZNYKu39zYhTtnTA9mI0dpLK30VXggk2aE28oGpX2hpET_A1SNPoBwFBAWudJvjSqOqp391CwTarq1YtGE8GaIizr-dNC8X3lUMoUEU3B1GK6A0J_8QYhEnYm_MvkSyeBirayp",
    intro: "本期工作坊以富贵高雅的“吉庆牡丹”为创作灵感，由省级非遗传承人林雅君老师亲自指导。我们将深度解锁广绣核心针法——铺针与平绣（渲染针），教您如何通过多层色彩过渐，表现花瓣细腻温润的立体浮雕之美。",
    highlightedTeacher: "林雅君",
    highlightedNeedlework: "铺针与平绣（渲染针）"
  },
  "2": {
    id: "2",
    title: "岭南风情工作坊",
    tag: "非遗传承",
    distance: "4.8km",
    price: "¥260",
    duration: "3.5小时",
    teacher: "林雅君",
    teacherTitle: "省级非物质文化遗产项目代表性传承人",
    teacherDesc: "从艺四十余载，擅长写实丝绣...",
    teacherAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDlAaqPcAJoW-2MogaMMO43yC8tSO7Eo9ZblcYIr7IDe_qobDjaSy0fWw6pD7AEIA8yqrKHODaT5-qN3h9ItM2QIPknkZBJZKe-aq7cBnrJ9SdqIHXvfUNe_KOOlfTveW7dok9SjDZbMgOX0Gu-WMqbwRI2RyOQxopMkeORnaV9m273OudjUcazk4DfVUq3dWTd6_bqaeH1TK1M9p6bidG69TicsCNlaDRMT5VSc-_GhQcIBiZdu5X5B--h9WeX2men2lwk64JTgtMy",
    locationName: "越秀区非遗展示中心",
    locationAddress: "广州市越秀区西湖路号",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAe_nI_C7sVQk7oA9o3WJQ4i_vRQJp8rS3j6V1p_x9kSJQyC42J5R0aJ7l4m199n",
    intro: "本期工作坊以极具地方特色的“岭南镬耳墙民居”为灵感，由省级非遗传承人林雅君老师指导。我们将探寻广绣中的叠针与直针法，为您呈现一幅立体的岭南风情长卷。",
    highlightedTeacher: "林雅君",
    highlightedNeedlework: "叠针与直针法"
  },
  "3": {
    id: "3",
    title: "劈针法入门课",
    tag: "非遗传承",
    distance: "1.2km",
    price: "¥199",
    duration: "2.5小时",
    teacher: "林雅君",
    teacherTitle: "省级非物质文化遗产项目代表性传承人",
    teacherDesc: "从艺四十余载，擅长写实丝绣...",
    teacherAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDlAaqPcAJoW-2MogaMMO43yC8tSO7Eo9ZblcYIr7IDe_qobDjaSy0fWw6pD7AEIA8yqrKHODaT5-qN3h9ItM2QIPknkZBJZKe-aq7cBnrJ9SdqIHXvfUNe_KOOlfTveW7dok9SjDZbMgOX0Gu-WMqbwRI2RyOQxopMkeORnaV9m273OudjUcazk4DfVUq3dWTd6_bqaeH1TK1M9p6bidG69TicsCNlaDRMT5VSc-_GhQcIBiZdu5X5B--h9WeX2men2lwk64JTgtMy",
    locationName: "越秀区非遗展示中心",
    locationAddress: "广州市越秀区西湖路号",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC2K7J0T24E5L8N3h2O9V7H9pT4M1gX0sB5pS1i_G9wY1iQW8pY2U6nR8eF4t6j1S4Q8I4g",
    intro: "专为入门学者设计的核心针法精品课。由非遗大师林雅君老师精心打造，学习广绣流传千年的“劈针法”。掌握如何将引线劈分成极细丝进行刺绣，感悟传统刺绣的巧夺天工。",
    highlightedTeacher: "林雅君",
    highlightedNeedlework: "劈针法"
  },
  "4": {
    id: "4",
    title: "羽毛刺绣技巧",
    tag: "大师班",
    distance: "6.1km",
    price: "¥399",
    duration: "5小时",
    teacher: "林雅君",
    teacherTitle: "省级非物质文化遗产项目代表性传承人",
    teacherDesc: "从艺四十余载，擅长写实丝绣...",
    teacherAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDlAaqPcAJoW-2MogaMMO43yC8tSO7Eo9ZblcYIr7IDe_qobDjaSy0fWw6pD7AEIA8yqrKHODaT5-qN3h9ItM2QIPknkZBJZKe-aq7cBnrJ9SdqIHXvfUNe_KOOlfTveW7dok9SjDZbMgOX0Gu-WMqbwRI2RyOQxopMkeORnaV9m273OudjUcazk4DfVUq3dWTd6_bqaeH1TK1M9p6bidG69TicsCNlaDRMT5VSc-_GhQcIBiZdu5X5B--h9WeX2men2lwk64JTgtMy",
    locationName: "越秀区非遗展示中心",
    locationAddress: "广州市越秀区西湖路号",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAn4lm7c-giKGNAT8Ltzf3zWIcGDJaJy7IN6PviHwROtnYUJ5Cjj1TZV4QS606YUrwLPhBaDTWuJvI03WPXRNJy5HEhg5ZPciNJ-cKjhsXriraQmt5hQVlzNWf7cn8vI0vkb5RIazdigOhA9Ipiy6u2yBWtqy8PjDweLX_KJ5c0Prp0EQB0TMsWlFbCwtUVLNkbabNINaaeazlD6wkvTzUmlp8nfswkfhk_e0cOPBvbIZxcfFjTsIe3KFgrd8A12w4e3oZfw-Y0B3bJ",
    intro: "由写实派大师林雅君教授的高难度广绣刺绣。主要解锁雀鸟、飞燕等羽翼部分，攻克翎毛层叠针、细绒丝绣法等顶尖技艺。掌握生动的写实层叠感，使图案浑然天成。",
    highlightedTeacher: "林雅君",
    highlightedNeedlework: "翎毛层叠针、细绒丝绣法"
  }
};

const DEFAULT_ITEM: ExperienceDetailItem = {
  id: "lichee",
  title: "荔枝红广绣针法工作坊",
  tag: "大师班",
  distance: "1.2km",
  price: "¥299",
  duration: "3小时",
  teacher: "林雅君",
  teacherTitle: "省级非物质文化遗产项目代表性传承人",
  teacherDesc: "从艺四十余载，擅长写实丝绣...",
  teacherAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDlAaqPcAJoW-2MogaMMO43yC8tSO7Eo9ZblcYIr7IDe_qobDjaSy0fWw6pD7AEIA8yqrKHODaT5-qN3h9ItM2QIPknkZBJZKe-aq7cBnrJ9SdqIHXvfUNe_KOOlfTveW7dok9SjDZbMgOX0Gu-WMqbwRI2RyOQxopMkeORnaV9m273OudjUcazk4DfVUq3dWTd6_bqaeH1TK1M9p6bidG69TicsCNlaDRMT5VSc-_GhQcIBiZdu5X5B--h9WeX2men2lwk64JTgtMy",
  locationName: "越秀区非遗展示中心",
  locationAddress: "广州市越秀区西湖路号",
  image: regeneratedImage,
  intro: "本期工作坊以岭南佳果“荔枝”为创作灵感，由省级非遗传承人林雅君老师亲自指导。我们将深度解锁广绣核心针法——续针（连环针），教您如何通过丝线层叠，表现荔枝壳凹凸有致的立体质感。",
  highlightedTeacher: "林雅君",
  highlightedNeedlework: "续针（连环针）"
};

export default function ExperienceDetail({ id, onBack, onNavigate }: { id?: string | number, onBack: () => void, onNavigate?: (path: string) => void }) {
  const safeId = id ? id.toString() : "lichee";
  const item = EXPERIENCES_MAP[safeId] || DEFAULT_ITEM;
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Let's render the detailed intro beautifully, by splitting and inserting highlighted spans.
  const renderIntroWithHighlights = (text: string, teacher: string, needlework: string) => {
    if (!text) return null;
    let elements: React.ReactNode[] = [];
    let currentText = text;

    // Helper to replace text with highlights
    try {
      // Find teacher
      const teacherIdx = currentText.indexOf(teacher);
      if (teacherIdx !== -1 && teacher) {
        elements.push(currentText.substring(0, teacherIdx));
        elements.push(
          <span key="teacher" className="text-[#D14936] font-bold">
            {teacher}
          </span>
        );
        currentText = currentText.substring(teacherIdx + teacher.length);
      }

      // Find needlework
      const needleworkIdx = currentText.indexOf(needlework);
      if (needleworkIdx !== -1 && needlework) {
        elements.push(currentText.substring(0, needleworkIdx));
        elements.push(
          <span key="needlework" className="text-[#B5935A] font-bold">
            {needlework}
          </span>
        );
        currentText = currentText.substring(needleworkIdx + needlework.length);
      }

      elements.push(currentText);
      return <>{elements}</>;
    } catch (e) {
      return <span>{text}</span>;
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#FAFAFA]" id="experience-detail-root">
      {/* Header */}
      <header className="px-4 py-3.5 flex justify-between items-center bg-white sticky top-0 z-20 shadow-sm border-b border-[#F5F5F5]">
        <button onClick={onBack} id="btn-back-experience-detail" className="p-1 -ml-1 text-[#D14936] active:opacity-80">
          <ArrowLeft size={22} className="stroke-[2.5]" />
        </button>
        <span className="text-[#D14936] text-[15px] font-medium ml-1">活动详情</span>
        <div className="flex-1" />
      </header>

      {/* Scrollable Main Area */}
      <main className="flex-1 overflow-y-auto no-scrollbar pb-6 bg-[#FAFAFA]">
        {/* Hero Image component with custom styling */}
        <div 
          className="h-[280px] w-full relative bg-[#EFEFEF] overflow-hidden cursor-pointer transition-all duration-150 active:scale-[0.98] select-none hover:brightness-[0.97]" 
          id="experience-detail-hero"
          onClick={() => setIsLightboxOpen(true)}
        >
          <img src={item.image} alt={item.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
            <div className="flex gap-2">
              {item.tag === '大师班' && (
                <span className="bg-[#E6C669] text-white text-[10px] font-bold px-2 py-0.5 rounded-sm shadow-sm tracking-wider">
                  大师班
                </span>
              )}
              <span className="bg-transparent text-white border border-white/80 text-[10px] font-medium px-2 py-0.5 rounded-sm tracking-wide">
                非遗传承
              </span>
            </div>
          </div>
        </div>

        {/* Title and Info section */}
        <div className="bg-white px-5 pt-5 pb-4 mb-4" id="experience-detail-intro-header">
          <div className="flex justify-between items-start gap-4 mb-4">
            <h2 className="text-[20px] font-bold text-[#222222] leading-tight tracking-wide flex-1">{item.title}</h2>
            <div className="text-right flex-shrink-0 mt-0.5">
              <div className="text-[#D14936] font-medium text-[22px] leading-none tracking-tight">{item.price}</div>
              <div className="text-[10.5px] text-[#999999] mt-2 font-medium">仅剩 4 名额</div>
            </div>
          </div>
          
          <div className="w-full h-[1px] bg-[#F5F5F5] mb-4"></div>
          
          <div className="flex gap-5">
            <div className="flex items-center gap-1.5 text-[#B5935A] text-[13px] font-medium">
              <Clock size={15} className="stroke-[2]" />
              <span>{item.duration}</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#B5935A] text-[13px] font-medium">
              <MapPin size={15} className="stroke-[2]" />
              <span>{item.distance}</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#B5935A] text-[13px] font-medium">
              <User size={15} className="stroke-[2]" />
              <span className="truncate max-w-[100px]">{item.teacher}大师</span>
            </div>
          </div>
        </div>

        <div className="px-4 space-y-4">
          
          {/* Course description section */}
          <section className="bg-white rounded-xl shadow-sm overflow-hidden relative border border-[#F5F5F5]" id="experience-course-intro">
            <div className="absolute left-0 top-4 bottom-4 w-1 bg-[#D14936] rounded-r-md"></div>
            <div className="p-5 pl-5">
              <h3 className="font-bold text-[15px] text-[#333333] mb-2.5">课程简介</h3>
              <p className="text-[13px] text-[#666666] leading-relaxed">
                {renderIntroWithHighlights(item.intro, item.highlightedTeacher, item.highlightedNeedlework)}
              </p>
            </div>
          </section>

          {/* Teacher Info */}
          <section className="bg-white rounded-xl py-4 px-5 shadow-sm border border-[#F5F5F5] flex items-center justify-between active:scale-[0.98] transition-transform cursor-pointer" id="experience-teacher-card">
            <div className="flex items-center gap-3.5 flex-1 overflow-hidden">
               <img src={item.teacherAvatar} alt={item.teacher} referrerPolicy="no-referrer" className="w-[50px] h-[50px] rounded-full object-cover shadow-sm flex-shrink-0" />
               <div className="flex-1 min-w-0">
                 <h3 className="font-bold text-[15px] text-[#222222] mb-1">{item.teacher}</h3>
                 <p className="text-[11px] text-[#B5935A] font-medium truncate mb-1">{item.teacherTitle}</p>
                 <p className="text-[12px] text-[#999999] truncate">{item.teacherDesc}</p>
               </div>
            </div>
            <ChevronRight size={20} className="text-[#999999] flex-shrink-0 ml-1" />
          </section>

          {/* Place/Map location */}
          <section className="bg-white rounded-xl shadow-sm overflow-hidden border border-[#F0F0F0]" id="experience-location-card">
            <div className="h-[140px] relative bg-[#2C3440]">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQqEDO4B_a1_X90bONtY14m1rJ4_Yw-0wI8UuA1u5gD4zZ3z5vO9cXx1vF3yIqQxZg1kC_aXG5y2_x3vM1ZtH9G1I7XvKqV8aA5cM4J6zH9qZ7Y5bNX4cQy0hB5P8eK8cN5bY0V2kH6L3Z_hT2pY1pZ4jL6bK2r1U9xX4tT1qH6X5bK0eU9cV8qR3fG7hI7zE6L8cJ2cZ5bQ7qH8wJ0eF5cT4vP9hN6qZ4kY8jB6sU9cG4wR3vP7tL2pB9eA1" alt="Map Location" className="w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <div className="w-10 h-10 bg-[#E64239]/20 rounded-full flex items-center justify-center animate-pulse">
                   <div className="w-[18px] h-[18px] bg-[#D12B22] rounded-full border-2 border-white shadow-sm flex items-center justify-center">
                     <div className="w-1.5 h-1.5 bg-white rounded-full opacity-60"></div>
                   </div>
                 </div>
              </div>
            </div>
            <div className="p-4 flex items-center justify-between gap-4">
               <div>
                 <h4 className="font-bold text-[14.5px] text-[#333333] mb-1">{item.locationName}</h4>
                 <p className="text-[12px] text-[#999999]">{item.locationAddress}</p>
               </div>
               <button 
                 id="btn-location-navigation"
                 className="text-[#D1A054] border border-[#D1A054] px-4 py-2.5 rounded-sm text-[13px] font-bold bg-white active:bg-[#FFFDF9] transition-colors whitespace-nowrap self-stretch flex items-center justify-center flex-col shadow-sm"
                 onClick={() => onNavigate?.('embroidery-map-detail')}
               >
                 <span>路线指<br/>引</span>
               </button>
            </div>
          </section>

          {/* Guideline constraints */}
          <section className="bg-[#FEF9ED] rounded-xl p-5 shadow-sm border border-[#FDEECF]" id="experience-notices">
            <h3 className="font-bold text-[14px] text-[#C19859] mb-4 flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-full border-[1.5px] border-[#C19859] flex items-center justify-center text-[#C19859] text-[10px] font-bold font-serif italic">i</span>
              预约须知
            </h3>
            <ul className="text-[12.5px] text-[#91713F] space-y-3.5 leading-[1.6]">
              <li className="flex items-start gap-2">
                <span className="w-1 h-1 rounded-full bg-[#C19859] mt-2 flex-shrink-0"></span>
                <span className="flex-1">请提前15分钟到达现场签到，领取刺绣工具包。</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1 h-1 rounded-full bg-[#C19859] mt-2 flex-shrink-0"></span>
                <span className="flex-1">费用已包含所有材料费（绣架、蚕丝线、真皮绣片）。</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1 h-1 rounded-full bg-[#C19859] mt-2 flex-shrink-0"></span>
                <span className="flex-1">开课前24小时内取消预约，恕不退款，可转赠名额。</span>
              </li>
            </ul>
          </section>

        </div>
      </main>

      {/* Bottom buttons action bar */}
      <div className="bg-white border-t border-[#F0F0F0] px-4 pt-4 pb-safe shadow-[0_-8px_24px_rgba(0,0,0,0.04)] flex items-center gap-4 z-20 mt-auto flex-shrink-0 relative" id="experience-detail-footer">
        <button 
          id="btn-chat-with-advisor"
          className="flex flex-col items-center justify-center text-[#666] active:opacity-80 w-[50px] transition-opacity ml-1"
          onClick={() => onNavigate?.('chat')}
        >
          <MessageSquare size={22} className="mb-0.5 stroke-[1.5]" />
          <span className="text-[11px] font-medium text-[#666]">咨询</span>
        </button>
        <button 
          id="btn-confirm-booking-now"
          className="flex flex-1 bg-[#C94738] text-white py-3 rounded-lg flex items-center justify-center gap-2 font-medium active:bg-[#C94738]/90 shadow-sm transition-colors text-[15px]"
          onClick={() => onNavigate?.('booking-confirm')}
        >
          <CalendarCheck size={18} className="stroke-[2]" /> 立即预约
        </button>
      </div>

      {/* Immersive Image Lightbox Preview Modal */}
      {isLightboxOpen && (
        <div 
          className="fixed inset-0 bg-black/95 z-[999] flex flex-col justify-between items-center py-12 px-4 animate-in fade-in duration-200 select-none animate-duration-150"
          id="image-lightbox-overlay"
          onClick={() => setIsLightboxOpen(false)}
        >
          {/* Lightbox Head */}
          <div className="w-full flex justify-between items-center text-white/90 max-w-md px-2 z-10">
            <span className="text-xs font-semibold tracking-widest text-[#B5935A]">精选图片预览</span>
            <button 
              className="p-2 -mr-2 text-white hover:text-gray-300 transition-colors focus:outline-none bg-black/30 rounded-full"
              onClick={() => setIsLightboxOpen(false)}
              id="btn-close-lightbox"
            >
              <ArrowLeft size={24} />
            </button>
          </div>

          {/* Lightbox Body (Optimized for full screen) */}
          <div className="flex-1 flex items-center justify-center max-w-md w-full my-4 relative">
            <img 
              src={item.image} 
              alt={item.title} 
              referrerPolicy="no-referrer"
              className="max-h-[65vh] max-w-full object-contain rounded-lg shadow-2xl transition-transform animate-in zoom-in-95 duration-200"
              onClick={(e) => e.stopPropagation()} 
            />
          </div>

          {/* Lightbox Footer Caption */}
          <div className="w-full max-w-md bg-black/50 backdrop-blur-md p-5 rounded-2xl border border-white/10 text-center shadow-lg" onClick={(e) => e.stopPropagation()}>
            <h4 className="text-white font-bold text-[16px] mb-1">{item.title}</h4>
            <p className="text-[#B5935A] text-xs font-medium">指导：{item.teacher} 大师 · 广州传统非遗广绣</p>
          </div>
        </div>
      )}
    </div>
  );
}
