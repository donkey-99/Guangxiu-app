import { useState } from 'react';
import { ArrowLeft, Share2, Calendar, MapPin, User, Map, MessageSquare, Edit } from 'lucide-react';
import { MOCK_DATA } from '../data';
import ModifyReservation from '../components/ModifyReservation';
import VoucherTicket from '../components/VoucherTicket';
import CustomerServiceChat from '../components/CustomerServiceChat';

interface ReservationDetailProps {
  id?: number;
  initialSection?: 'detail' | 'modify' | 'voucher' | 'chat';
  onBack: () => void;
}

const DETAILS_BY_ID: Record<number, {
  title: string;
  teacher: string;
  teacherTitle: string;
  desc: string;
  fullLocation: string;
  location: string;
  time: string;
  image: string;
}> = {
  1: {
    title: "荔枝红广绣针法工作坊",
    teacher: "林雅君",
    teacherTitle: "省重点非遗传承人",
    desc: "本期工作坊将由资深广绣传承人林大师亲自指导，重点教授广绣核心针法——“荔枝红”针法的运用。您将亲手尝试桑蚕丝线劈理，体验经典色彩层叠的艺术魅力，并现场完成一件精美的荔枝刺绣绣品小样。",
    fullLocation: "越秀区非物质文化遗产展示中心",
    location: "五盘非遗馆 · A06席",
    time: "今天 14:00",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAq9KjgRGT_VgywbeqAUYQ6F3wbq00xDrMSemdHWgfwyaxOqbQh1XJ4bySXckTokFDFiwjyIiHPUu4K8XTOr22YOx5Qo5Iym_EwJV79QdHzXEnDVQ0c-FD6dgzjeL5xQ3qlZLCQKadLpnPgiysD6z2JuwLOYYiVhI4QoyWb1-yHqWmB3IsPgOhG0qZ6oJse5gv71F7LT3oR6kFOXcLMCwegn08uMU5kINz3FZAyrjB2UNHfUkSHyA8v0lKcZ1YIQx-oaSXC2LcGcEdc"
  },
  2: {
    title: "牡丹绣法进阶研习班",
    teacher: "苏秀华",
    teacherTitle: "非遗粤绣二级工艺美术大师",
    desc: "平绣是广绣最核心、使用最广泛的入门技艺。本课程重点讲解排针的匀称度与线理平顺，您将现场亲手劈线调丝，在素面手绢上完成一朵玉兰花的轮廓刺绣，轻松掌握平绣的核心秘诀。",
    fullLocation: "沙面文化街区 · 欧陆文化馆一处",
    location: "陈家祠 2号绣坊",
    time: "10月12日 09:30",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBh1bDK8Bg82c3j4Nb7_A-QD525oK44IKABqtpuBQGhls7zNNv4xwl41IOscQH2txkv-OTov4lWikxrXqvlSG-fcXrwIlCDRau2_q3eqMQgEc1PGscCBRRpf8t_nCzSpbfqJ-p8n6MZNYKu39zYhTtnTA9mI0dpLK30VXggk2aE28oGpX2hpET_A1SNPoBwFBAWudJvjSqOqp391CwTarq1YtGE8GaIizr-dNC8X3lUMoUEU3B1GK6A0J_8QYhEnYm_MvkSyeBirayp"
  },
  3: {
    title: "金凤呈祥主题绣座",
    teacher: "梁雪梅",
    teacherTitle: "岭南大师工艺传承特级大师",
    desc: "金凤呈祥是迎福纳吉的标志性广绣经典图样。本场讲座与实操体验特邀梁老师，带领贵宾亲自探索羽毛劈线与亮片拼合的交错技法，并为定制刺绣扇底上色。",
    fullLocation: "南海神庙工艺坊 · 1展厅",
    location: "南海神庙工艺坊",
    time: "10月5日 15:00",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBNJy0oFEauwUcyR-sn0dqNblKbXvvG_csFBNKGTq51_EOMjANOQepSeCjhfIe-6u1-5ls4i7ABRkT5FWB5IQeyTY_VLetdbPTJrJBuqIsU1cv8KsE8BA4I-yRCuvFMWlk3IuPyXt11inIxpjlN371_g4ytjBsQhGSIcf0d3zZEn7K1f8CC7uFj0Hx0PR1xHTw1L6yPDaYWXKcgGjy6p6EPragj5rI_tFZXVZIPXrf-PwyT9GZWndWHquW8r6tQkIr9zxOuHIERS874"
  },
  4: {
    title: "岭南花果传统技艺课",
    teacher: "潘楚健",
    teacherTitle: "广绣优秀独立非遗工艺家",
    desc: "岭南多岭谷，荔枝芭蕉皆可绣。本课程聚焦于植物多变纹理的质感，分享劈丝后色彩过渡的晕针和咬合针法，为每位同好完成一把精美熟红荔枝折扇面奠定极佳基础。",
    fullLocation: "广州市文化馆 · 非遗工坊3区",
    location: "广州市文化馆",
    time: "9月28日 10:00",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDrH-v3eKk_tJd2E4Qx1z8K-uA5FvR5y18gK8tP2w9pG4O7t9s1u2mG4a1V1tG0aL5qZ4h4I4tq4eR9r2iX5A9L4e5C9v4G7s9W7H"
  }
};

export default function ReservationDetail({ id = 1, initialSection = 'detail', onBack }: ReservationDetailProps) {
  const safeId = id && DETAILS_BY_ID[id] ? id : 1;
  const item = DETAILS_BY_ID[safeId];
  
  // High-fidelity active dynamic sections
  const [section, setSection] = useState<'detail' | 'modify' | 'voucher' | 'chat'>(initialSection);
  const [reservationTime, setReservationTime] = useState(item.time);

  // If the section state shifts to modify, render the ModifyReservation Component
  if (section === 'modify') {
    return (
      <ModifyReservation
        currentTitle={item.title}
        currentTime={reservationTime}
        currentLocation={item.fullLocation}
        onClose={() => setSection('detail')}
        onSave={(newTime) => {
          setReservationTime(newTime);
          setSection('detail');
        }}
      />
    );
  }

  // If the section state shifts to voucher, render the VoucherTicket Component
  if (section === 'voucher') {
    return (
      <VoucherTicket
        currentTitle={item.title}
        currentTime={reservationTime}
        currentLocation={item.fullLocation}
        onClose={() => setSection('detail')}
      />
    );
  }

  // If the section state shifts to chat, render the CustomerServiceChat Component
  if (section === 'chat') {
    return (
      <CustomerServiceChat
        currentTitle={item.title}
        currentLocation={item.fullLocation}
        onClose={() => setSection('detail')}
      />
    );
  }

  // Default Detail Section
  return (
    <div className="flex flex-col h-full bg-background-page animate-in fade-in duration-200">
      <header className="px-4 py-3 flex justify-between items-center bg-transparent absolute top-0 w-full z-10 text-white select-none">
        <button onClick={onBack} className="p-1.5 -ml-1.5 active:bg-black/20 rounded-full transition-colors drop-shadow-md focus:outline-none">
          <ArrowLeft size={22} className="text-white" />
        </button>
        <h1 className="font-bold text-[16px] drop-shadow-md tracking-wider">预约详情</h1>
        <button className="p-1.5 -mr-1.5 active:bg-black/20 rounded-full transition-colors drop-shadow-md focus:outline-none">
          <Share2 size={22} className="text-white" />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar pb-6 relative">
        {/* Hero Image */}
        <div className="h-60 relative w-full select-none bg-[#333]">
          <img src={item.image} alt={item.title} referrerPolicy="no-referrer" className="w-full h-full object-cover opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-transparent"></div>
        </div>

        {/* Info Card */}
        <div className="bg-surface-container-lowest rounded-t-3xl -mt-6 relative z-10 p-5 shadow-xs border-b border-border-default/25">
          <span className="bg-gradient-to-r from-[#D14936]/10 to-[#E97666]/5 text-[#D14936] text-[10px] font-extrabold px-3 py-1 rounded-full border border-[#D14936]/15 inline-block mb-3 select-none">
            非遗研学 · 精细排针特设
          </span>
          <h2 className="text-lg font-bold text-[#5A413B] leading-snug mb-4">{item.title}</h2>
          
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#FFF5F0] border border-[#FDE5DC] flex items-center justify-center text-[#D14936] flex-shrink-0">
                <Calendar size={18} />
              </div>
              <div>
                <p className="text-[10px] text-text-secondary font-medium leading-none mb-1 shadow-xs">面授研习时辰</p>
                <p className="text-xs font-bold text-[#5A413B]">{reservationTime}</p>
              </div>
            </div>
            
            <div className="flex gap-3 border-t border-border-default/40 pt-4">
              <div className="w-9 h-9 rounded-xl bg-[#FFFDF5] border border-[#FBEAD4] flex items-center justify-center text-[#CDA16A] flex-shrink-0">
                <MapPin size={18} />
              </div>
              <div>
                <p className="text-[10px] text-text-secondary font-medium leading-none mb-1">典雅席位地址</p>
                <p className="text-xs font-bold text-[#5A413B] mb-0.5">{item.fullLocation}</p>
                <p className="text-[10.5px] text-[#A68F89] font-medium">{item.location}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sections */}
        <div className="p-4 space-y-6">
          {/* Introduction */}
          <section>
             <div className="flex items-center gap-2 mb-3 select-none">
               <div className="w-1.5 h-4 bg-[#D14936] rounded-full"></div>
               <h3 className="text-sm font-extrabold text-[#5A413B]">研习体验亮点</h3>
             </div>
             <div className="bg-surface-container-lowest rounded-2xl p-4.5 shadow-xs border border-border-default">
               <p className="text-xs text-[#5A413B]/90 leading-relaxed font-medium mb-4 whitespace-pre-line">
                 {item.desc}
               </p>
               <div className="flex items-center gap-3 border-t border-dashed border-[#E9DDD7] pt-4 select-none">
                 <div className="w-10 h-10 rounded-full bg-[#FFFDF5] border border-[#CDA16A]/20 flex items-center justify-center text-[#CDA16A] flex-shrink-0">
                    <User size={20} className="stroke-[1.5]" />
                 </div>
                 <div>
                   <p className="text-[10px] text-[#A68F89] font-semibold leading-none mb-1">专属指导老师</p>
                   <p className="text-xs font-bold text-[#5A413B]">
                     {item.teacher} <span className="text-[10px] font-normal text-text-secondary">（{item.teacherTitle}）</span>
                   </p>
                 </div>
               </div>
             </div>
          </section>

          {/* Location Map */}
          <section>
             <div className="flex items-center gap-2 mb-3 select-none">
               <div className="w-1.5 h-4 bg-[#D14936] rounded-full"></div>
               <h3 className="text-sm font-extrabold text-[#5A413B]">工坊地点指南</h3>
             </div>
             <div className="rounded-2xl overflow-hidden shadow-xs border border-border-default relative h-36 select-none bg-[#EAEAEA]">
               <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIZ7vHiYEVy9nutbhwwyQWQ7jYjAM017acq9OqMsArFj5kA1nGVh1MIeRKXZmXl04GOZxVSC4mvzMbIdskAo0CUsgWPqDXoYyMiU_-ch2pXgoBr_s-vdiP3MvNkW7E3UuqUWibNUZR6lLMcxqNmNPG4zc9daHJZAPeq7IbMT2zgC27OD_IWXQ7k7OXp49BbTd3YixZSjmjISIoUo9RRMi699TNq41xhAK4Uu_zb_mVAXoM3NtXcs2D0xmYupxpynOxj4PevbsfTtqG" alt="Map" className="w-full h-full object-cover" />
               <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                  <button className="bg-white/95 backdrop-blur-xs px-4 py-2 rounded-full shadow-md border border-border-default flex items-center gap-1.5 text-xs font-semibold text-[#5A413B] active:scale-95 transition-transform cursor-pointer focus:outline-none">
                    <Map size={14} className="text-[#D14936]" /> 在系统中查看地图
                  </button>
               </div>
               <div className="absolute bottom-2 right-12 text-[#D14936] drop-shadow-md">
                 <MapPin size={22} className="fill-[#D14936] text-white" />
               </div>
             </div>
          </section>
        </div>
      </main>

      {/* Bottom Action Bar */}
      <div className="bg-white border-t border-border-default px-4 pt-4 pb-safe shadow-[0_-8px_24px_rgba(0,0,0,0.04)] flex items-center gap-3 z-20 mt-auto flex-shrink-0 select-none">
        
        <button 
          onClick={() => setSection('chat')}
          className="flex flex-col items-center justify-center text-[#7A645F] active:opacity-60 w-12 focus:outline-none"
        >
          <MessageSquare size={19} className="mb-0.5 text-[#CDA16A]" />
          <span className="text-[9px] font-bold">联系客服</span>
        </button>

        <button 
          onClick={() => setSection('modify')}
          className="flex-1 bg-white border border-[#CDA16A] text-[#CDA16A] hover:bg-[#FFFDFB] py-2.5 rounded-xl flex items-center justify-center gap-1.5 text-xs font-semibold active:scale-98 transition-all focus:outline-none"
        >
          <Edit size={14} /> 修改预约
        </button>

        <button 
          onClick={() => setSection('voucher')}
          className="flex-1 bg-[#D14936] hover:bg-[#B33523] text-white py-2.5 rounded-xl text-xs font-bold shadow-md active:scale-98 transition-all focus:outline-none"
        >
          入场凭证
        </button>

      </div>
    </div>
  );
}
