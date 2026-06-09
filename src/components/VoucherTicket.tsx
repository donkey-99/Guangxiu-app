import { useState, useEffect } from 'react';
import { ArrowLeft, MapPin, Calendar, Clock, RefreshCw, QrCode, Download, ShieldCheck, Ticket } from 'lucide-react';

interface VoucherTicketProps {
  currentTitle: string;
  currentTime: string;
  currentLocation: string;
  onClose: () => void;
}

export default function VoucherTicket({ currentTitle, currentTime, currentLocation, onClose }: VoucherTicketProps) {
  const [tickerTime, setTickerTime] = useState(new Date().toLocaleTimeString());
  const [downloadState, setDownloadState] = useState<'idle' | 'saving' | 'success'>('idle');

  // Real-time ticker for a security signature feel!
  useEffect(() => {
    const interval = setInterval(() => {
      setTickerTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleDownload = () => {
    setDownloadState('saving');
    setTimeout(() => {
      setDownloadState('success');
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full bg-[#181515] select-none text-white overflow-hidden font-sans">
      
      {/* Top Header */}
      <header className="px-4 py-3 flex justify-between items-center bg-transparent relative z-10">
        <button onClick={onClose} className="p-2 -ml-2 text-white/80 active:text-white transition-colors bg-white/10 rounded-full focus:outline-none">
          <ArrowLeft size={20} />
        </button>
        <h1 className="font-bold text-sm tracking-widest text-[#CDA16A]">非遗入场凭证</h1>
        <div className="w-8"></div> {/* Spacer balance */}
      </header>

      {/* Main Container */}
      <main className="flex-1 overflow-y-auto px-5 py-4 pb-12 flex flex-col items-center justify-start no-scrollbar">
        
        {/* Real Ticket Body Card */}
        <div className="w-full max-w-sm bg-[#FFFDFB] text-[#5A413B] rounded-2xl shadow-2xl relative overflow-hidden flex flex-col mt-2 animate-in fade-in zoom-in-95 duration-200">
          
          {/* Accent Gold Thread Bar */}
          <div className="h-2 w-full bg-gradient-to-r from-[#D14936] via-[#CDA16A] to-[#D14936]"></div>

          <div className="p-5 pb-4 flex flex-col relative">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] text-[#A68F89] tracking-wider uppercase font-bold block mb-1">CRAFT MASTER WORKSHOP</span>
                <span className="bg-[#FFF5F0] text-[#D14936] border border-[#FDE5DC] text-[9.5px] font-bold px-2 py-0.5 rounded-full inline-block">
                  广绣非遗研学券
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-[#CDA16A] flex items-center gap-1">
                  <ShieldCheck size={14} className="text-[#2E7D32]" />
                  签名有效
                </span>
              </div>
            </div>

            <h3 className="text-[17px] font-extrabold text-[#5A413B] mt-4 leading-tight">
              {currentTitle}
            </h3>

            {/* Custom elegant detail rows */}
            <div className="mt-5 space-y-2.5 text-xs">
              <div className="flex items-start gap-2 text-[#7A645F]">
                <Calendar size={14} className="text-[#CDA16A] flex-shrink-0 mt-0.5" />
                <div className="flex-1 leading-normal font-medium">
                  <span className="text-[10px] text-[#A68F89] block leading-none mb-0.5">预约时间</span>
                  {currentTime}
                </div>
              </div>
              <div className="flex items-start gap-2 text-[#7A645F]">
                <MapPin size={14} className="text-[#CDA16A] flex-shrink-0 mt-0.5" />
                <div className="flex-1 leading-normal font-medium">
                  <span className="text-[10px] text-[#A68F89] block leading-none mb-0.5">活动地点</span>
                  {currentLocation}
                </div>
              </div>
            </div>
          </div>

          {/* Semicircle perforation ticket cutoffs line (Standard boarding pass tear concept) */}
          <div className="relative h-6 flex items-center justify-between my-2">
            <div className="w-4 h-6 bg-[#181515] rounded-r-full -ml-2 border-r border-[#181515]"></div>
            <div className="flex-1 border-b-2 border-dashed border-[#E9DDD7] mx-2"></div>
            <div className="w-4 h-6 bg-[#181515] rounded-l-full -mr-2 border-l border-[#181515]"></div>
          </div>

          {/* Ticket bottom section containing secure dynamic barcode and QR validation */}
          <div className="p-5 pt-0 flex flex-col items-center">
            
            {/* Elegant laser QR scanner focus animation container */}
            <div className="bg-[#FAF6F0] border border-[#ECDDC7] rounded-xl p-4 flex flex-col items-center relative group w-full max-w-[200px]">
              
              {/* Corner target lines of scan focus */}
              <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t-2 border-l-2 border-[#D14936]"></div>
              <div className="absolute top-2 right-2 w-3.5 h-3.5 border-t-2 border-r-2 border-[#D14936]"></div>
              <div className="absolute bottom-2 left-2 w-3.5 h-3.5 border-b-2 border-l-2 border-[#D14936]"></div>
              <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b-2 border-r-2 border-[#D14936]"></div>

              {/* Running green laser bar animation */}
              <div className="absolute left-2 right-2 top-11 h-[2px] bg-emerald-500 shadow-[0_0_8px_#10b981] animate-bounce opacity-80 z-20"></div>

              {/* The QR SVG code pattern */}
              <div className="relative p-2.5 bg-white rounded-lg shadow-inner">
                <QrCode size={110} className="text-[#3E2925] tracking-wide" />
              </div>

              {/* Ticking security signature string underneath */}
              <span className="text-[9.5px] font-mono text-[#D14936] font-bold mt-2 tracking-widest text-center">
                CHECKPOINT SECURITY
              </span>
            </div>

            {/* Simulated barcode */}
            <div className="flex flex-col items-center mt-5 w-full">
              <div className="h-9 w-full max-w-[220px] bg-[repeating-linear-gradient(90deg,#5A413B_0px,#5A413B_3px,transparent_3px,transparent_6px,#5A413B_6px,#5A413B_7px,transparent_7px,transparent_10px)] opacity-85"></div>
              <span className="text-[10px] font-mono tracking-widest text-[#8E7873] mt-1.5 font-bold">
                GX-8809-2026-0604-{currentTime.includes('今天') ? 'A' : 'B'}
              </span>
            </div>

            <div className="w-full bg-[#FCFAF6] border border-[#F3E6D0] rounded-xl p-3 text-center mt-5">
              <span className="text-[10px] text-[#A68F89] block tracking-wide font-bold">
                📋 安全动态签署校验
              </span>
              <span className="text-xs font-mono font-bold text-[#5A413B] mt-1 block">
                {tickerTime} · VALID
              </span>
            </div>

            <div className="flex items-center gap-1.5 mt-4 text-[10px] text-[#A68F89] font-medium selection:bg-transparent">
              <Ticket size={12} className="text-[#CDA16A]" />
              凭二维码现场扫码签到并兑换丝线绣料包
            </div>
          </div>
        </div>

        {/* Action Button: One-click Download to Album */}
        <div className="w-full max-w-sm mt-6 flex flex-col gap-2">
          <button 
            disabled={downloadState === 'saving'}
            onClick={handleDownload}
            className={`w-full py-3.5 rounded-xl font-bold text-sm shadow-md flex items-center justify-center gap-2 transition-all outline-none ${
              downloadState === 'success'
                ? 'bg-emerald-600 text-white'
                : 'bg-[#D14936] hover:bg-[#B33523] text-white active:scale-98'
            }`}
          >
            {downloadState === 'idle' && (
              <>
                <Download size={16} /> 保存电子票到本地相册
              </>
            )}
            {downloadState === 'saving' && (
              <>
                <RefreshCw size={16} className="animate-spin" /> 正在渲染凭证高清图...
              </>
            )}
            {downloadState === 'success' && (
              <>
                ✓ 已顺利存入您的手机相册
              </>
            )}
          </button>
          
          <button 
            onClick={onClose}
            className="w-full py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-white/80 rounded-xl font-semibold text-xs tracking-wider transition-colors outline-none mt-1"
          >
            关闭凭证页面
          </button>
        </div>

      </main>

      {/* Save Success Alert Notification */}
      {downloadState === 'success' && (
        <div className="fixed inset-x-4 bottom-20 bg-[#EFFDF2] border border-[#BFF3CD] p-4.5 rounded-2xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-6 duration-300 z-[1000] text-gray-800">
          <div className="w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center text-[#2E7D32] flex-shrink-0">
             <ShieldCheck size={20} />
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-[#1B5E20]">凭证保存成功！</h4>
            <p className="text-[10.5px] text-emerald-800 mt-0.5 font-medium leading-relaxed">
              电子凭证已成功渲染并保存至系统相册。您在线下签到时，出示本地相册中的二维码即可。
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
