import { ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function BookingConfirm({ onBack, onNavigate }: { onBack: () => void, onNavigate?: (path: string) => void }) {
  return (
    <div className="flex flex-col h-full bg-surface-container-low">
      <header className="px-4 py-3 flex justify-between items-center bg-surface sticky top-0 z-10 shadow-sm border-b border-border-default/50">
        <button onClick={onBack} className="p-1 -ml-1 active:opacity-80">
          <ArrowLeft size={24} className="text-on-surface" />
        </button>
        <h1 className="font-semibold text-lg text-on-surface absolute left-1/2 -translate-x-1/2">确认预约</h1>
        <div className="w-6"></div>
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-6 space-y-4 no-scrollbar pb-6">
        
        {/* Order Details */}
        <section className="bg-surface-container-lowest rounded-xl p-4 shadow-sm border border-border-default">
          <div className="flex gap-3 mb-4">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLxXzOWdep1J7ZWrrxGD3VE-Ewdwp7uHVM29OCKshLdbCvzi4gXy6sKxLTjhs4yGKg2iUpGajQkYPjp5cLVZDVrHfee3CV4ktqWf_jA4R-huFVtWWz6MPzCzMjmC5Aq0IkGu_dMIT6LqtI9ayBFPs7UDVT9Q8FNAHwoldkt9BfRmz2YI4qhKcv652cbJ-F-Y3uJM-CYUZ1hAmFNV6AY2wDhg87stzvWR5RksGZgZ3VZwk6-6lK0cgFVPYejoU_c3fYUP9MNDCgc74s" alt="Thumbnail" className="w-20 h-20 object-cover rounded-lg" />
            <div className="flex flex-col flex-1">
              <h3 className="font-semibold text-sm text-on-surface mb-1">荔枝红广绣针法工作坊</h3>
              <p className="text-xs text-text-secondary mb-1">林雅君大师  ·  3小时</p>
              <div className="mt-auto flex justify-between items-end">
                <span className="text-xs text-text-secondary line-through">¥399</span>
                <span className="text-lg font-bold text-lychee-red">¥299</span>
              </div>
            </div>
          </div>
          <div className="border-t border-border-default/50 pt-3 flex justify-between items-center text-sm">
            <span className="text-on-surface-variant">预约日期</span>
            <span className="text-on-surface font-medium">明天 14:00 - 17:00</span>
          </div>
          <div className="border-t border-border-default/50 mt-3 pt-3 flex justify-between items-center text-sm">
            <span className="text-on-surface-variant">预约人数</span>
            <div className="flex items-center gap-3">
              <button className="w-6 h-6 rounded-full border border-border-default flex items-center justify-center text-text-placeholder">-</button>
              <span className="font-medium text-on-surface">1</span>
              <button className="w-6 h-6 rounded-full border border-border-default flex items-center justify-center text-on-surface">+</button>
            </div>
          </div>
        </section>

        {/* Contact Info */}
        <section className="bg-surface-container-lowest rounded-xl p-4 shadow-sm border border-border-default">
          <h3 className="font-semibold text-sm text-on-surface mb-3">联系人信息</h3>
          <div className="space-y-4">
            <div className="flex items-center border-b border-border-default/50 pb-2">
              <span className="text-sm text-on-surface-variant w-16">姓名</span>
              <input type="text" placeholder="填写姓名" defaultValue="林云" className="flex-1 bg-transparent text-sm text-on-surface outline-none" />
            </div>
            <div className="flex items-center border-b border-border-default/50 pb-2">
              <span className="text-sm text-on-surface-variant w-16">手机号</span>
              <input type="tel" placeholder="填写手机号码" defaultValue="13800138000" className="flex-1 bg-transparent text-sm text-on-surface outline-none" />
            </div>
          </div>
        </section>
        
        {/* Payment Method */}
        <section className="bg-surface-container-lowest rounded-xl p-4 shadow-sm border border-border-default">
          <h3 className="font-semibold text-sm text-on-surface mb-3">支付方式</h3>
          <div className="flex items-center justify-between py-2">
             <div className="flex items-center gap-2">
               <div className="w-6 h-6 bg-green-500 rounded flex items-center justify-center">
                 <span className="text-white text-xs font-bold w-full text-center">W</span>
               </div>
               <span className="text-sm text-on-surface">微信支付</span>
             </div>
             <CheckCircle2 size={20} className="text-green-500 fill-green-50" />
          </div>
        </section>

      </main>

      <div className="bg-surface border-t border-border-default px-4 pt-3 pb-safe shadow-[0_-8px_24px_rgba(0,0,0,0.04)] flex items-center justify-between z-20 mt-auto flex-shrink-0">
        <div>
          <span className="text-xs text-text-secondary">合计：</span>
          <span className="text-xl font-bold text-lychee-red">¥299</span>
        </div>
        <button 
          className="bg-lychee-red text-white px-8 py-2.5 rounded-lg font-medium active:opacity-90 shadow-sm"
          onClick={() => {
            alert('预订成功！');
            onNavigate?.('my-reservations');
          }}
        >
          确认支付
        </button>
      </div>
    </div>
  );
}
