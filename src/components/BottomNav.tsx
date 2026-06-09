interface BottomNavProps {
  currentTab: string;
  onChange: (tab: string) => void;
}

// Custom Hand-crafted Cartoon Icons matching the traditional PRD color scheme
// Icon wrapper size: always w-11 h-9 to ensure absolute uniform layout
const HomeIconCustom = ({ isActive }: { isActive: boolean }) => {
  return (
    <div className={`relative w-11 h-9 flex items-center justify-center transition-all duration-200 ${isActive ? 'scale-110' : 'scale-95'}`}>
      {/* Silk Gold Shadow offset */}
      <svg className="absolute w-8 h-8 translate-x-[2px] translate-y-[2px] text-[#CDA16A] fill-current" viewBox="0 0 100 100">
        <path d="M 50 12 C 32 12, 12 32, 12 50 C 12 68, 32 88, 50 88 C 68 88, 88 68, 88 50 C 88 32, 68 12, 50 12" />
        <path d="M 30 50 A 20 20 0 1 0 70 50 A 20 20 0 1 0 30 50" />
      </svg>
      {/* Flower main Lychee Red petal shape with thick outline */}
      <svg className="absolute w-8 h-8 text-[#D14936] fill-current" viewBox="0 0 100 100">
        <path 
          d="M 50 10 C 35 10, 25 25, 25 40 C 10 40, 10 55, 25 65 C 25 80, 40 90, 50 90 C 65 90, 75 80, 75 65 C 90 55, 90 40, 75 40 C 75 25, 65 10, 50 10 Z" 
          stroke="#5A413B" 
          strokeWidth="7.5" 
          strokeLinejoin="round"
        />
        {/* Inner white circle hole */}
        <circle cx="50" cy="50" r="10" fill="#FFFFFF" stroke="#5A413B" strokeWidth="7.5" />
        {/* Stem curve */}
        <path 
          d="M 50 60 Q 42 78, 48 85" 
          fill="none" 
          stroke="#5A413B" 
          strokeWidth="7.5" 
          strokeLinecap="round"
        />
      </svg>
      {/* A tiny gold accent crescent on the right of the flower */}
      <span className="absolute right-0.5 bottom-1 w-2 h-2 bg-[#CDA16A] border-[1.5px] border-[#5A413B] rounded-full"></span>
    </div>
  );
};

const ShowcaseIconCustom = ({ isActive }: { isActive: boolean }) => {
  return (
    <div className={`relative w-11 h-9 flex items-center justify-center transition-all duration-200 ${isActive ? 'scale-110' : 'scale-95'}`}>
      {/* Lychee Red Shadow offset */}
      <svg className="absolute w-8 h-8 translate-x-[2px] translate-y-[2px] text-[#D14936] fill-current" viewBox="0 0 100 100">
        <path d="M 20 40 L 80 40 L 75 90 L 25 90 Z" />
      </svg>
      {/* Silk Gold main container */}
      <svg className="absolute w-8 h-8 text-[#CDA16A] fill-current" viewBox="0 0 100 100">
        <path 
          d="M 22 35 C 22 35, 20 38, 20 42 L 25 85 C 25 89, 29 92, 33 92 L 67 92 C 71 92, 75 89, 75 85 L 80 42 C 80 38, 78 35, 78 35 Z" 
          stroke="#5A413B" 
          strokeWidth="7.5" 
          strokeLinejoin="round" 
        />
        {/* Handle */}
        <path 
          d="M 38 35 C 38 15, 62 15, 62 35" 
          fill="none" 
          stroke="#5A413B" 
          strokeWidth="7.5" 
          strokeLinecap="round" 
        />
        {/* Small horizontal center accent block */}
        <rect x="42" y="55" width="16" height="6" rx="3" fill="#FFFFFF" stroke="#5A413B" strokeWidth="5" />
      </svg>
      {/* Floating red heart on top-right */}
      <div className="absolute top-[-2px] right-[2px] transform rotate-12 scale-[0.75]">
        <svg className="w-3.5 h-3.5 text-[#D14936] fill-current" viewBox="0 0 24 24" stroke="#5A413B" strokeWidth="2.5">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </div>
    </div>
  );
};

// Hand-drawn clapping hands with a star in the middle for '和拍'
// Elegant symmetrical hand vectors with an explicit spacious gap, clear fingers, and twin palm crease lines.
// Left hand: Silk Gold (#CDA16A), Right hand: Lychee Red (#D14936), Center Star: Glow Yellow (#FED049) with thick outlines (#5A413B)
const MatchIconCustom = ({ isActive }: { isActive: boolean }) => {
  return (
    <div className={`relative w-11 h-9 flex items-center justify-center transition-all duration-200 ${isActive ? 'scale-110' : 'scale-95'}`}>
      <svg className="w-8.5 h-8.5 overflow-visible" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        
        {/* Left hand (placed further left with realistic cartoon fingers and palm creases) */}
        <g transform="translate(-18, 4)">
          {/* Symmetrical Left Hand Outer Shape */}
          <path
            d="M 15 72 C 10 65, 8 50, 10 40 C 10 32, 17 32, 17 41 C 17 30, 24 30, 24 39 C 24 26, 31 26, 31 38 C 31 27, 38 28, 38 41 C 41 40, 48 42, 47 50 C 46 56, 34 68, 24 72 C 20 73, 17 73, 15 72 Z"
            fill="#CDA16A"
            stroke="#5A413B"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Twin palm crease lines to make the palm realistic and satisfy '还有两条线条, 手掌更加明显' */}
          <path
            d="M 21 46 C 26 49, 32 47, 35 43"
            stroke="#5A413B"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 25 58 Q 33 55, 34 48"
            stroke="#5A413B"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* Right hand (perfectly mirrored and shifted symmetrically right with palm creases) */}
        <g transform="translate(118, 4) scale(-1, 1)">
          {/* Symmetrical Right Hand Outer Shape */}
          <path
            d="M 15 72 C 10 65, 8 50, 10 40 C 10 32, 17 32, 17 41 C 17 30, 24 30, 24 39 C 24 26, 31 26, 31 38 C 31 27, 38 28, 38 41 C 41 40, 48 42, 47 50 C 46 56, 34 68, 24 72 C 20 73, 17 73, 15 72 Z"
            fill="#D14936"
            stroke="#5A413B"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Twin palm crease lines */}
          <path
            d="M 21 46 C 26 49, 32 47, 35 43"
            stroke="#5A413B"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 25 58 Q 33 55, 34 48"
            stroke="#5A413B"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* Central glowing connection star centered in the gap */}
        <path
          d="M 50 24 L 54 36 L 68 36 L 57 44 L 61 57 L 50 49 L 39 57 L 43 44 L 32 36 L 46 36 Z"
          fill="#FED049"
          stroke="#5A413B"
          strokeWidth="6.5"
          strokeLinejoin="round"
        />

        {/* Dynamic decorative clap arcs (two harmonious lines representing active rhythm) */}
        <path d="M 28 14 Q 20 6, 12 8" stroke="#CDA16A" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M 72 14 Q 80 6, 88 8" stroke="#CDA16A" strokeWidth="6" strokeLinecap="round" fill="none" />
      </svg>
    </div>
  );
};

const NotificationsIconCustom = ({ isActive, badge }: { isActive: boolean, badge?: boolean }) => {
  return (
    <div className={`relative w-11 h-9 flex items-center justify-center transition-all duration-200 ${isActive ? 'scale-110 font-bold' : 'scale-95'}`}>
      {/* Lychee Red Shadow offset */}
      <svg className="absolute w-8.5 h-8.5 translate-x-[2px] translate-y-[2px] text-[#D14936] fill-current" viewBox="0 0 100 100">
        <path d="M 20 20 C 20 20, 80 20, 80 45 C 80 70, 60 70, 50 70 L 25 85 L 25 70 C 20 70, 20 50, 20 20" />
      </svg>
      {/* Silk Gold main message bubble */}
      <svg className="absolute w-8.5 h-8.5 text-[#CDA16A] fill-current" viewBox="0 0 100 100">
        <path 
          d="M 15 25 C 15 17, 22 10, 30 10 L 75 10 C 83 10, 90 17, 90 25 L 90 60 C 90 68, 83 75, 75 75 L 48 75 L 28 88 C 24 91, 20 88, 20 83 L 20 75 C 17 73, 15 67, 15 62 Z" 
          stroke="#5A413B" 
          strokeWidth="7.5" 
          strokeLinejoin="round" 
        />
        {/* Cute white highlight pill on the left inside */}
        <rect x="28" y="24" width="8" height="18" rx="4" fill="#FFFFFF" />
        {/* Cute thick loop curly tail detail */}
        <path 
          d="M 52 35 C 56 25, 70 28, 70 38 C 70 48, 55 48, 62 58" 
          fill="none" 
          stroke="#5A413B" 
          strokeWidth="7.5" 
          strokeLinecap="round" 
        />
      </svg>
      {/* Floating red dot on the right side of speech bubble */}
      <span className="absolute right-0.5 top-3 w-2 h-2 bg-[#D14936] rounded-full border-[1.5px] border-[#5A413B]"></span>
      
      {/* Red unread badge */}
      {badge && (
        <span className="absolute top-0 right-0 w-3 h-3 bg-red-600 rounded-full border-2 border-white"></span>
      )}
    </div>
  );
};

const ProfileIconCustom = ({ isActive }: { isActive: boolean }) => {
  return (
    <div className={`relative w-11 h-9 flex items-center justify-center transition-all duration-200 ${isActive ? 'scale-110' : 'scale-95'}`}>
      {/* Silk Gold offset shadow */}
      <svg className="absolute w-8.5 h-8.5 translate-x-[2.5px] translate-y-[2.5px] text-[#CDA16A] fill-current" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="42" />
      </svg>
      {/* Lychee Red main circle */}
      <svg className="absolute w-8.5 h-8.5 text-[#D14936] fill-current" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="42" stroke="#5A413B" strokeWidth="7.5" />
        {/* Left eye tick (") */}
        <path d="M 33 34 L 33 46" stroke="#5A413B" strokeWidth="7.5" strokeLinecap="round" />
        {/* Right eye tick (") */}
        <path d="M 43 34 L 43 46" stroke="#5A413B" strokeWidth="7.5" strokeLinecap="round" />
        {/* Face smile curved line on the bottom-right */}
        <path 
          d="M 47 62 C 55 64, 69 57, 65 43" 
          fill="none" 
          stroke="#5A413B" 
          strokeWidth="7.5" 
          strokeLinecap="round" 
        />
      </svg>
    </div>
  );
};

export default function BottomNav({ currentTab, onChange }: BottomNavProps) {
  const tabs = [
    { id: 'home', label: '寻绣', component: HomeIconCustom },
    { id: 'showcase', label: '作品广场', component: ShowcaseIconCustom },
    { id: 'match', label: '和拍', component: MatchIconCustom },
    { id: 'notifications', label: '消息', component: NotificationsIconCustom, badge: true },
    { id: 'profile', label: '我的', component: ProfileIconCustom },
  ];

  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-24px)] max-w-[380px] z-50 pointer-events-none">
      {/* 
        Single Unified Capsule with 15% transparency frosted glass style.
        The height is carefully configured to 66px to strictly accommodate 
        uniform padding and ensure labels are perfectly contained with zero overlapping.
      */}
      <nav className="relative w-full h-[66px] bg-white/15 backdrop-blur-md rounded-[26px] shadow-[0_12px_45px_rgba(17,17,17,0.12)] border border-white/20 z-20 flex justify-around items-center select-none px-1 pointer-events-auto">
        {tabs.map((tab) => {
          const IconComponent = tab.component;
          const isActive = currentTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className="flex flex-col items-center justify-center w-[66px] h-full focus:outline-none transition-transform active:scale-95 relative"
            >
              {/* Elegant Uniform Icon wrapper with precise target height of 9 units (h-9) */}
              <div className="relative mb-1 flex items-center justify-center h-9">
                <IconComponent isActive={isActive} {...(tab.badge ? { badge: true } : {})} />
              </div>

              {/* Text Label is aligned beautifully and uniformly beneath each tab */}
              <span className={`transition-all duration-150 tracking-wider text-[11px] font-bold ${
                isActive 
                  ? 'text-[#D14936] font-extrabold' 
                  : 'text-gray-500/90'
              }`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
