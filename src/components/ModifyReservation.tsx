import { useState } from 'react';
import { Calendar, Clock, Users, ShieldAlert, CheckCircle2, Loader2, ArrowLeft } from 'lucide-react';

interface ModifyReservationProps {
  currentTitle: string;
  currentTime: string;
  currentLocation: string;
  onClose: () => void;
  onSave: (newTime: string) => void;
}

const AVAILABLE_DATES = [
  { day: '今天', date: '6月4日', available: true, slotsLeft: 2 },
  { day: '明天', date: '6月5日', available: true, slotsLeft: 5 },
  { day: '周六', date: '6月6日', available: true, slotsLeft: 0 },
  { day: '周日', date: '6月7日', available: true, slotsLeft: 3 },
  { day: '下周一', date: '6月8日', available: true, slotsLeft: 8 },
];

const TIME_SLOTS = [
  { value: '09:30', label: '上午场 09:30-12:00', labelShort: '上午场' },
  { value: '14:00', label: '下午场 14:00-16:30', labelShort: '下午场' },
  { value: '19:00', label: '夜间班 19:00-21:30 (名家特释)', labelShort: '夜间专场' },
];

export default function ModifyReservation({ currentTitle, currentTime, currentLocation, onClose, onSave }: ModifyReservationProps) {
  const [selectedDate, setSelectedDate] = useState(0);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('14:00');
  const [guestCount, setGuestCount] = useState(1);
  const [materialType, setMaterialType] = useState('silk');
  
  // Status checkstates
  const [status, setStatus] = useState<'edit' | 'submitting' | 'success'>('edit');

  const handleMinus = () => {
    if (guestCount > 1) setGuestCount(prev => prev - 1);
  };

  const handlePlus = () => {
    if (guestCount < 5) setGuestCount(prev => prev + 1);
  };

  const handleConfirm = () => {
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
    }, 1800);
  };

  const handleFinish = () => {
    const dateObj = AVAILABLE_DATES[selectedDate];
    const timeSlotShort = TIME_SLOTS.find(t => t.value === selectedTimeSlot)?.value || '14:00';
    const formattedNewTime = `${dateObj.day === '今天' || dateObj.day === '明天' ? dateObj.day : dateObj.date} ${timeSlotShort}`;
    
    onSave(formattedNewTime);
  };

  if (status === 'submitting') {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-[#FCF9F6] px-6 select-none animate-in fade-in duration-300">
        <div className="relative mb-6">
          <div className="w-16 h-16 rounded-full border-4 border-[#B5935A]/10 border-t-[#D14936] animate-spin flex items-center justify-center"></div>
          <Loader2 className="absolute inset-0 m-auto text-[#D14936] animate-pulse" size={24} />
        </div>
        <h3 className="text-base font-bold text-[#5A413B] mb-2">正在安排绣位...</h3>
        <p className="text-xs text-[#A68F89] text-center max-w-xs leading-relaxed">
          正在为您调度非遗传承助理与蚕丝、针线刺绣材料，请稍候。
        </p>
      </div>
    );
  }

  if (status === 'success') {
    const tSlot = TIME_SLOTS.find(t => t.value === selectedTimeSlot);
    return (
      <div className="flex flex-col justify-between h-full bg-[#FFFDFB] p-6 select-none animate-in zoom-in-95 duration-300">
        <div className="flex-1 flex flex-col items-center justify-center text-center mt-8">
          <div className="w-16 h-16 rounded-full bg-[#EAF7ED] flex items-center justify-center mb-6 text-[#2E7D32] shadow-sm animate-bounce">
            <CheckCircle2 size={38} className="stroke-[2.5]" />
          </div>
          <h2 className="text-xl font-bold text-[#5A413B] mb-2">预约修改成功！</h2>
          <p className="text-xs text-[#8E7873] max-w-xs mb-8">
            系统已更新您的入场电子凭证，请凭更新后的签到码按时出席活动
          </p>

          <div className="w-full max-w-sm bg-[#FCFAF6] border border-[#F3E6D0] rounded-2xl p-5 text-left shadow-xs">
            <h4 className="text-xs font-bold text-[#A68F89] tracking-wider uppercase mb-3">更新后的预约详情</h4>
            <div className="space-y-3">
              <div>
                <span className="text-[10px] text-[#A68F89] block">体验主题</span>
                <span className="text-sm font-bold text-[#5A413B]">{currentTitle}</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] text-[#A68F89] block">修改后时间</span>
                  <span className="text-sm font-bold text-[#D14936] flex items-center gap-1">
                    <Calendar size={13} /> {AVAILABLE_DATES[selectedDate].date} {selectedTimeSlot}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-[#A68F89] block">席位人数</span>
                  <span className="text-sm font-bold text-[#5A413B] flex items-center gap-1">
                    <Users size={13} /> {guestCount} 位
                  </span>
                </div>
              </div>
              <div>
                <span className="text-[10px] text-[#A68F89] block">材料偏好</span>
                <span className="text-xs text-[#5A413B] font-medium bg-white border border-[#EDE1D0] px-2.5 py-1 rounded inline-block mt-1">
                  {materialType === 'silk' ? '✨ 天青真丝线蚕丝包' : '💫 金罗金线华丽包'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <button 
          onClick={handleFinish}
          className="w-full bg-[#D14936] hover:bg-[#B33523] text-white py-3.5 rounded-xl font-bold shadow-md transition-colors text-sm focus:outline-none"
        >
          返回预约详情
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-[#FAFAFA] select-none">
      {/* Scrollable Area */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-6">
        
        {/* Reservation Summary */}
        <div className="bg-gradient-to-br from-[#D14936] to-[#E97666] text-white p-5 rounded-b-3xl shadow-md">
          <span className="bg-white/20 text-white text-[10px] font-bold tracking-wider px-2.5 py-0.5 rounded-full inline-block mb-2">
            申请改签 · 预约管理
          </span>
          <h2 className="text-lg font-bold leading-snug mb-1 drop-shadow-xs">{currentTitle}</h2>
          <p className="text-white/85 text-xs flex items-center gap-1.5 mt-2">
            <Clock size={13} /> 原定：{currentTime}
          </p>
        </div>

        <div className="p-5 space-y-6">
          {/* Day selection */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-sm font-bold text-[#5A413B] flex items-center gap-1">
                <Calendar size={16} className="text-[#D14936]" /> 1. 选择新日期
              </h3>
              <span className="text-[10px] bg-[#FFF5F0] text-[#D14936] border border-[#FDE5DC] px-2 py-0.5 rounded-full font-bold">每日开放3场</span>
            </div>
            
            <div className="flex gap-2 w-full overflow-x-auto no-scrollbar py-1">
              {AVAILABLE_DATES.map((date, idx) => {
                const isSelected = selectedDate === idx;
                const isFull = date.slotsLeft === 0;
                return (
                  <button
                    key={idx}
                    disabled={isFull}
                    onClick={() => setSelectedDate(idx)}
                    className={`flex-shrink-0 w-20 py-2.5 rounded-xl flex flex-col items-center border transition-all relative outline-none ${
                      isFull 
                        ? 'bg-gray-100 border-gray-200 opacity-50 cursor-not-allowed'
                        : isSelected
                          ? 'bg-[#FFF5F0] border-[#D14936] text-[#D14936] shadow-xs'
                          : 'bg-white border-[#E9DDD7] text-[#5A413B]'
                    }`}
                  >
                    <span className="text-[10px] opacity-80 font-medium mb-1">{date.day}</span>
                    <span className="text-xs font-bold font-mono">{date.date.split('月')[1]}</span>
                    
                    {/* Tiny availability pills */}
                    {!isFull ? (
                      <span className={`text-[8.5px] mt-1.5 font-bold ${date.slotsLeft <= 3 ? 'text-[#D14936]' : 'text-[#CDA16A]'}`}>
                        {date.slotsLeft <= 3 ? `剩${date.slotsLeft}席` : '充沛'}
                      </span>
                    ) : (
                      <span className="text-[8.5px] text-[#A68F89] mt-1.5 font-bold">满席</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time Slot selection */}
          <div>
            <h3 className="text-sm font-bold text-[#5A413B] mb-3 flex items-center gap-1">
              <Clock size={16} className="text-[#D14936]" /> 2. 选取时间场次
            </h3>
            <div className="space-y-2">
              {TIME_SLOTS.map((slot) => {
                const isSelected = selectedTimeSlot === slot.value;
                return (
                  <button
                    key={slot.value}
                    onClick={() => setSelectedTimeSlot(slot.value)}
                    className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between transition-all outline-none ${
                      isSelected
                        ? 'bg-[#FFFDFB] border-[#CDA16A] text-[#CDA16A] shadow-xs ring-1 ring-[#CDA16A]'
                        : 'bg-white border-[#E9DDD7] text-[#5A413B]'
                    }`}
                  >
                    <div className="flex flex-col">
                      <span className="text-xs font-bold">{slot.label}</span>
                      <span className="text-[10px] text-gray-400 mt-1">含精选红茶配点心一客及绣材一份</span>
                    </div>
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 ${isSelected ? 'border-[#CDA16A] bg-[#CDA16A]' : 'border-gray-300'}`}>
                      {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white"></div>}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Guest range counter */}
          <div>
            <h3 className="text-sm font-bold text-[#5A413B] mb-3 flex items-center gap-1">
              <Users size={16} className="text-[#D14936]" /> 3. 预约席位数
            </h3>
            <div className="bg-white border border-[#E9DDD7] p-4 rounded-xl flex items-center justify-between shadow-xs">
              <div>
                <span className="text-xs font-bold text-[#5A413B] block">刺绣同行席位</span>
                <span className="text-[10px] text-gray-400">最多可预约 5 个席位，以便统一布料</span>
              </div>
              <div className="flex items-center gap-4 bg-gray-50 border border-gray-200/60 p-1.5 rounded-xl">
                <button 
                  onClick={handleMinus}
                  disabled={guestCount <= 1}
                  className="w-8 h-8 rounded-lg bg-white flex items-center justify-center font-bold text-gray-600 border border-gray-200 disabled:opacity-40 select-none cursor-pointer hover:bg-gray-50"
                >
                  -
                </button>
                <span className="font-mono font-bold text-sm text-[#5A413B] w-4 text-center">{guestCount}</span>
                <button 
                  onClick={handlePlus}
                  disabled={guestCount >= 5}
                  className="w-8 h-8 rounded-lg bg-white flex items-center justify-center font-bold text-gray-600 border border-gray-200 disabled:opacity-40 select-none cursor-pointer hover:bg-gray-50"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Craft materials option - super elite detailed touch */}
          <div>
            <h3 className="text-sm font-bold text-[#5A413B] mb-3">4. 极理劈线丝绸包规格</h3>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => setMaterialType('silk')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  materialType === 'silk' 
                    ? 'bg-[#FFF9F6] border-[#D14936] ring-[1px] ring-[#D14936]/10' 
                    : 'bg-white border-[#E9DDD7]'
                }`}
              >
                <span className="text-xs font-bold text-[#5A413B] block mb-1">天青真丝包</span>
                <span className="text-[9.5px] text-gray-400 block leading-tight">含苏式重磅天青纯蚕丝线与精细不锈钢针</span>
              </button>
              <button 
                onClick={() => setMaterialType('gold')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  materialType === 'gold' 
                    ? 'bg-[#FFF9F6] border-[#D14936] ring-[1px] ring-[#D14936]/10' 
                    : 'bg-white border-[#E9DDD7]'
                }`}
              >
                <span className="text-xs font-bold text-[#5A413B] block mb-1">金罗拼盘包</span>
                <span className="text-[9.5px] text-gray-400 block leading-tight">含重金盘线与荔枝熟红双金线大套</span>
              </button>
            </div>
          </div>

          {/* Friendly terms notice board */}
          <div className="bg-[#FFFBF2] border border-[#FBEAD4] rounded-xl p-4 flex gap-3">
            <ShieldAlert className="text-[#CDA16A] flex-shrink-0 mt-0.5" size={16} />
            <div className="flex-1">
              <h5 className="text-xs font-bold text-[#5A413B]">非遗研习预约规则说明</h5>
              <p className="text-[10px] text-[#A68F89] leading-relaxed mt-1">
                广绣绣材皆为手工定制，因丝绸材料劈制流程繁复，改签需提前2小时提出。改签不换乘、不扣减研习工时。
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Footer sticky bar */}
      <div className="bg-white border-t border-[#F5E6E3] px-4 pt-4 pb-safe flex items-center justify-between gap-4">
        <button 
          onClick={onClose}
          className="flex-1 bg-white border border-[#E9DDD7] text-[#5A413B] py-3 rounded-xl font-bold text-sm active:bg-gray-50 transition-colors focus:outline-none"
        >
          取消改签
        </button>
        <button 
          onClick={handleConfirm}
          className="flex-1 bg-[#D14936] hover:bg-[#B33523] text-white py-3 rounded-xl font-bold text-sm shadow-md transition-colors focus:outline-none"
        >
          立即保存修改
        </button>
      </div>
    </div>
  );
}
