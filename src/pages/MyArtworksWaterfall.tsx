import { ArrowLeft, Heart, MessageCircle, Share2, Sparkles, LayoutGrid } from 'lucide-react';
import { MOCK_DATA } from '../data';

// Extended list of the user's beautiful artworks to demonstrate a gorgeous waterfall/masonry gallery
const USER_ARTWORKS = [
  {
    id: 'artwork-1',
    title: '夏日荔韵',
    likes: 120,
    comments: 32,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLxXzOWdep1J7ZWrrxGD3VE-Ewdwp7uHVM29OCKshLdbCvzi4gXy6sKxLTjhs4yGKg2iUpGajQkYPjp5cLVZDVrHfee3CV4ktqWf_jA4R-huFVtWWz6MPzCzMjmC5Aq0IkGu_dMIT6LqtI9ayBFPs7UDVT9Q8FNAHwoldkt9BfRmz2YI4qhKcv652cbJ-F-Y3uJM-CYUZ1hAmFNV6AY2wDhg87stzvWR5RksGZgZ3VZwk6-6lK0cgFVPYejoU_c3fYUP9MNDCgc74s',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'artwork-2',
    title: '金枝玉叶',
    likes: 85,
    comments: 15,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWLHEpmW767sHHi2-tLgsyCItbsV20gSFWHH36O-Ex2v5V_NuIZfmpGWgAcVkx4MVvemx6F4l3Silum4S4dk4ex6hGWdSZInaKw2fTLQa87TaaTlzEjs5mjYNllgDQZaq-h0Y2rb4_k3lb79Qno9Bu9tbpNgn3h10Zdw6yksHOv1_GGTnDlZUtQ5dWtqIXLO9RrRXSZQiz61cvt1rZxJSvoSiU_UpZiKXUSdKSTyjSfu7dQTBgSG-ueXedAMZZfXFr-IC-DVIrdPnD',
    aspect: 'aspect-[1/1]',
  },
  {
    id: 'artwork-3',
    title: '锦绣中华',
    likes: 245,
    comments: 48,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBh1bDK8Bg82c3j4Nb7_A-QD525oK44IKABqtpuBQGhls7zNNv4xwl41IOscQH2txkv-OTov4lWikxrXqvlSG-fcXrwIlCDRau2_q3eqMQgEc1PGscCBRRpf8t_nCzSpbfqJ-p8n6MZNYKu39zYhTtnTA9mI0dpLK30VXggk2aE28oGpX2hpET_A1SNPoBwFBAWudJvjSqOqp391CwTarq1YtGE8GaIizr-dNC8X3lUMoUEU3B1GK6A0J_8QYhEnYm_MvkSyeBirayp',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'artwork-4',
    title: '丝路明珠',
    likes: 198,
    comments: 29,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAn4lm7c-giKGNAT8Ltzf3zWIcGDJaJy7IN6PviHwROtnYUJ5Cjj1TZV4QS606YUrwLPhBaDTWuJvI03WPXRNJy5HEhg5ZPciNJ-cKjhsXriraQmt5hQVlzNWf7cn8vI0vkb5RIazdigOhA9Ipiy6u2yBWtqy8PjDweLX_KJ5c0Prp0EQB0TMsWlFbCwtUVLNkbabNINaaeazlD6wkvTzUmlp8nfswkfhk_e0cOPBvbIZxcfFjTsIe3KFgrd8A12w4e3oZfw-Y0B3bJ',
    aspect: 'aspect-[3/5]',
  },
  {
    id: 'artwork-5',
    title: '清莲微雨',
    likes: 137,
    comments: 22,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAq9KjgRGT_VgywbeqAUYQ6F3wbq00xDrMSemdHWgfwyaxOqbQh1XJ4bySXckTokFDFiwjyIiHPUu4K8XTOr22YOx5Qo5Iym_EwJV79QdHzXEnDVQ0c-FD6dgzjeL5xQ3qlZLCQKadLpnPgiysD6z2JuwLOYYiVhI4QoyWb1-yHqWmB3IsPgOhG0qZ6oJse5gv71F7LT3oR6kFOXcLMCwegn08uMU5kINz3FZAyrjB2UNHfUkSHyA8v0lKcZ1YIQx-oaSXC2LcGcEdc',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'artwork-6',
    title: '双凤朝阳',
    likes: 310,
    comments: 54,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuApbqyFiKpn7wBZjvI-zh1lLeesOx8sIJrbG9xTZ-h6QeotJfBRSLesoqBpyPAGsdJzwOMgscvrLoPTxCnFcAXVCMq5bJZ5q13knel2Crcq6mJwILjkDEC0DlTrSyXKuJM-kfI3vsoZts2QxjiI31vvsJAPkV5-HugZ52Ij_ir8wGvO0dufRiIGSZdXu6CkeTP9iomva2zVh_pFZYDVnXOJjD15bb8Y2DToHAuQdVH18UwceMrP5-cUfzxv7KBI35OtitaAJ-rCWzul',
    aspect: 'aspect-[1/1]',
  },
  {
    id: 'artwork-7',
    title: '粤韵新画',
    likes: 154,
    comments: 18,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCIZ7vHiYEVy9nutbhwwyQWQ7jYjAM017acq9OqMsArFj5kA1nGVh1MIeRKXZmXl04GOZxVSC4mvzMbIdskAo0CUsgWPqDXoYyMiU_-ch2pXgoBr_s-vdiP3MvNkW7E3UuqUWibNUZR6lLMcxqNmNPG4zc9daHJZAPeq7IbMT2zgC27OD_IWXQ7k7OXp49BbTd3YixZSjmjISIoUo9RRMi699TNq41xhAK4Uu_zb_mVAXoM3NtXcs2D0xmYupxpynOxj4PevbsfTtqG',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'artwork-8',
    title: '非遗芳华',
    likes: 212,
    comments: 42,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCV3D7E9J0Z8K3vM1X5Y8Q2H9P4s5I1e7C9A4V6O9R5w1N0H4qFTu9F1G4E7Y3W8S6I2Z8L5T3x1D0',
    aspect: 'aspect-[3/4]',
  }
];

export default function MyArtworksWaterfall({ onBack, onNavigate }: { onBack: () => void; onNavigate?: (path: string) => void }) {
  // Stagger items into two columns
  const leftColumn = USER_ARTWORKS.filter((_, idx) => idx % 2 === 0);
  const rightColumn = USER_ARTWORKS.filter((_, idx) => idx % 2 !== 0);

  const handleArtworkClick = (id: string) => {
    // Navigate to artwork-1 or artwork-2 if clicked, default to artwork-1 for others to maintain high-fidelity preview
    if (id === 'artwork-2') {
      onNavigate?.('artwork-2-from-gallery');
    } else {
      onNavigate?.('artwork-1-from-gallery');
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#FFFBF9]">
      {/* Search Header */}
      <header className="px-4 py-3 flex items-center justify-between sticky top-0 z-10 bg-[#FFFBF9]/90 backdrop-blur-md border-b border-[#FBEAD4]/50">
        <button onClick={onBack} className="p-1.5 -ml-1.5 text-lychee-red hover:bg-[#FFF5F3] active:scale-95 transition-all rounded-full flex items-center justify-center focus:outline-none">
          <ArrowLeft size={22} />
        </button>
        <div className="flex items-center gap-1.5">
          <LayoutGrid size={18} className="text-[#D14936]" />
          <h1 className="font-semibold text-[16px] text-on-surface">我的作品展</h1>
        </div>
        <div className="w-8"></div> {/* balance out spacing */}
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto px-3.5 py-4 space-y-4 no-scrollbar pb-24">
        
        {/* User Info mini card */}
        <div className="bg-[#FFF8F0] border border-[#FBEAD4] rounded-2xl p-4 flex items-center gap-3.5 mb-2 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
          <img 
            src={MOCK_DATA.user.avatar} 
            alt="My Avatar" 
            className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm flex-shrink-0"
          />
          <div>
            <div className="flex items-center gap-1.5">
              <h2 className="text-[14.5px] font-bold text-on-surface">{MOCK_DATA.user.name}</h2>
              <span className="bg-[#FFF5F3] text-[#D14936] text-[10px] px-1.5 py-0.5 rounded-full font-medium">非遗作者</span>
            </div>
            <p className="text-[11.5px] text-text-secondary mt-0.5">共上传了 {USER_ARTWORKS.length} 件艺术针法大作</p>
          </div>
        </div>

        {/* Dynamic Two-Column Masonry Grill */}
        <div className="grid grid-cols-2 gap-3.5 items-start">
          
          {/* Left Column */}
          <div className="flex flex-col gap-3.5">
            {leftColumn.map((item) => (
              <div 
                key={item.id}
                onClick={() => handleArtworkClick(item.id)}
                className="bg-white rounded-[16px] border border-border-default/60 shadow-[0_2px_10px_rgba(0,0,0,0.03)] overflow-hidden cursor-pointer hover:shadow-md active:scale-[0.98] transition-all group"
              >
                <div className={`relative ${item.aspect} w-full overflow-hidden bg-surface-container`}>
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  {/* Subtle hover gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <div className="p-3">
                  <h3 className="text-[13.5px] font-semibold text-on-surface truncate group-hover:text-[#D14936] transition-colors">{item.title}</h3>
                  
                  <div className="flex items-center justify-between mt-2 pt-1 border-t border-gray-50 text-[11.5px] text-text-secondary">
                    <span className="flex items-center gap-1">
                      <Heart size={12} className="text-[#D14936] fill-[#D14936]/10" />
                      <span>{item.likes}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle size={12} className="text-text-placeholder" />
                      <span>{item.comments}</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-3.5">
            {rightColumn.map((item) => (
              <div 
                key={item.id}
                onClick={() => handleArtworkClick(item.id)}
                className="bg-white rounded-[16px] border border-border-default/60 shadow-[0_2px_10px_rgba(0,0,0,0.03)] overflow-hidden cursor-pointer hover:shadow-md active:scale-[0.98] transition-all group"
              >
                <div className={`relative ${item.aspect} w-full overflow-hidden bg-surface-container`}>
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  {/* Subtle hover gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <div className="p-3">
                  <h3 className="text-[13.5px] font-semibold text-on-surface truncate group-hover:text-[#D14936] transition-colors">{item.title}</h3>
                  
                  <div className="flex items-center justify-between mt-2 pt-1 border-t border-gray-50 text-[11.5px] text-text-secondary">
                    <span className="flex items-center gap-1">
                      <Heart size={12} className="text-[#D14936] fill-[#D14936]/10" />
                      <span>{item.likes}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle size={12} className="text-text-placeholder" />
                      <span>{item.comments}</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Minimalist Info Prompt at bottom */}
        <div className="flex justify-center items-center gap-1.5 py-6 text-[12px] text-text-placeholder font-medium">
          <Sparkles size={12} className="text-[#D14936]" />
          <span>非遗数字美术馆 · 记录每件指尖巨作</span>
        </div>

      </main>
    </div>
  );
}
