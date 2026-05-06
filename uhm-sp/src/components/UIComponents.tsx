import { motion } from "motion/react";
import { 
  Palette, 
  Search, 
  Menu, 
  ArrowUpRight, 
  Sparkles,
  Zap,
  Image as ImageIcon,
  MessageCircle,
} from "lucide-react";

export const FloatingIcon = ({ icon: Icon, color, top, left, right, delay }: any) => (
  <motion.div
    initial={{ y: 0, opacity: 0 }}
    animate={{ 
      y: [0, -15, 0],
      opacity: [0.3, 0.5, 0.3]
    }}
    transition={{ 
      duration: 6, 
      repeat: Infinity, 
      ease: "easeInOut",
      delay 
    }}
    className="absolute pointer-events-none z-0 will-change-transform"
    style={{ top, left, right }}
  >
    <div className={`p-4 rounded-2xl glass border-white/5`}>
      <Icon size={32} className={color} />
    </div>
  </motion.div>
);

export const FeatureCard = ({ icon: Icon, number, title, description, color, bgColor }: any) => (
  <div className="glass-darker p-5 rounded-3xl border border-white/5 relative overflow-hidden group hover:border-white/10 transition-all flex flex-col gap-4">
    <div className={`absolute top-4 right-6 text-4xl md:text-5xl font-black opacity-10 group-hover:opacity-20 transition-opacity italic select-none ${color}`}>{number}</div>
    <div className="flex items-center gap-3 relative z-10">
      <div className={`p-2.5 rounded-xl ${bgColor} border border-white/5`}>
        <Icon size={20} className={color} />
      </div>
      <h3 className="font-bold text-sm tracking-tight text-white/90">{title}</h3>
    </div>
    <p className="text-[11px] text-white/40 leading-relaxed font-medium relative z-10">{description}</p>
  </div>
);

export const AICard = ({ isGenerating, onGenerate, onSwitchView, isDesktop = false }: { isGenerating: boolean; onGenerate: () => void; onSwitchView?: () => void; isDesktop?: boolean }) => (
  <div className={isDesktop ? "px-3 py-3" : "mt-4 px-2"}>
    <button 
      onClick={() => {
        onGenerate();
        if (onSwitchView) onSwitchView();
      }}
      disabled={isGenerating}
      className="relative w-full group overflow-hidden rounded-2xl p-[1px] transition-transform hover:scale-[1.01] active:scale-[0.98] disabled:opacity-80 disabled:cursor-wait will-change-transform"
    >
      {/* Dynamic Border Glow - Simplified */}
      <div className={`absolute inset-0 bg-gradient-to-br from-purple-500/60 via-cyan-400/60 to-blue-600/60 transition-opacity duration-300 opacity-40 group-hover:opacity-100 ${isGenerating ? 'animate-pulse' : ''}`} />
      
      <div className={`relative ${isDesktop ? 'bg-[#0a0a20]' : 'bg-[#0d0d21]'} rounded-2xl p-4 flex flex-col gap-3 text-left overflow-hidden h-full`}>
        {/* Simplified Background Accents */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-[40px] -mr-16 -mt-16 pointer-events-none group-hover:opacity-40 transition-opacity" />
        
        {/* Status indicator */}
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-2">
            <div className={`px-2 py-0.5 rounded-md border border-cyan-500/20 bg-cyan-500/5 flex items-center gap-1.5`}>
              <div className={`w-1 h-1 rounded-full bg-cyan-400 ${isGenerating ? 'animate-ping' : ''}`} />
              <span className="text-[7px] font-black uppercase tracking-[0.2em] text-cyan-300/80">System Ready</span>
            </div>
          </div>
          <motion.div 
            animate={isGenerating ? { rotate: 360 } : {}} 
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            className="will-change-transform"
          >
             <Sparkles size={12} className="text-white/20 group-hover:text-cyan-400 transition-colors" />
          </motion.div>
        </div>

        <div className="flex items-center gap-4 relative z-10">
          <div className={`w-10 h-10 shrink-0 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-cyan-400/30 transition-all`}>
            <Zap size={18} className={`text-purple-400 group-hover:text-cyan-300 transition-colors ${isGenerating ? 'animate-pulse' : ''}`} />
          </div>
          <div className="min-w-0">
            <h4 className="text-[11px] font-black uppercase tracking-[0.15em] text-white/90 group-hover:text-cyan-200 transition-colors">
              {isGenerating ? 'AI Generating...' : 'Tạo ảnh tự động'}
            </h4>
            <p className="text-[9px] text-white/30 font-bold uppercase tracking-wider line-clamp-1 group-hover:text-white/60 transition-colors">
              {isGenerating ? 'Processing request...' : 'Neural Engine Active'}
            </p>
          </div>
        </div>

        {/* Progress Bar (Visual Only) */}
        {isGenerating && (
          <div className="h-0.5 w-full bg-white/5 rounded-full overflow-hidden relative z-10">
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400 to-transparent will-change-transform"
             />
          </div>
        )}
      </div>
    </button>
  </div>
);

export const AssetCard = ({ asset, index, setPreviewImage }: any) => {
  const isActuallyMotion = asset.isMotion || asset.image.toLowerCase().includes('.gif');
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.03 }}
      className="glass-darker border border-white/10 rounded-2xl overflow-hidden group hover:border-cyan-500/40 transition-all duration-500 flex flex-col relative hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(34,211,238,0.15)]"
    >
      <div className="relative aspect-video overflow-hidden flex items-center justify-center bg-black/40">
        <img src={asset.image} alt={asset.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        
        {/* Top edge light effect */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <div className="absolute top-2 left-2 flex gap-1.5">
          <div className={`px-2 py-0.5 rounded-md backdrop-blur-md border flex items-center gap-1 shadow-lg ${isActuallyMotion ? 'bg-fuchsia-600/20 border-fuchsia-500/30' : 'bg-cyan-600/20 border-cyan-500/30'}`}>
            <div className={`w-1 h-1 rounded-full ${isActuallyMotion ? 'bg-fuchsia-400' : 'bg-cyan-400'}`} />
            <span className={`text-[7px] font-black uppercase tracking-widest ${isActuallyMotion ? 'text-fuchsia-300' : 'text-cyan-300'}`}>{isActuallyMotion ? 'Motion' : 'Static'}</span>
          </div>
        </div>
        
        
        <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-md border border-white/10 px-1.5 py-0.5 rounded text-white/60 font-mono text-[8px] font-black">
          #{asset.id.toString().padStart(3, '0')}
        </div>
        
        <div className="absolute bottom-2 left-2">
          <div className={`px-1.5 py-0 rounded border text-[8px] font-black text-white/90 shadow-lg backdrop-blur-md ${isActuallyMotion ? 'bg-purple-600/40 border-purple-400/50' : 'bg-blue-600/40 border-blue-400/50'}`}>{isActuallyMotion ? 'Ae' : 'Ps'}</div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      
      <div className="p-2 flex flex-col gap-1.5 flex-1 bg-gradient-to-b from-transparent to-black/30">
        <div className="space-y-0">
          <h3 className="font-bold text-[13px] tracking-tight group-hover:text-cyan-400 transition-colors line-clamp-1">{asset.title}</h3>
          <p className="text-white/40 text-[7px] uppercase font-black tracking-widest">{asset.subtitle}</p>
        </div>
        <div className="mt-auto flex items-center justify-between pt-0.5">
          <div className="flex flex-col">
            <span className="text-[7px] text-white/30 uppercase font-black tracking-tighter">Giá</span>
            <span className="text-[13px] font-black neon-text-cyan">{asset.price} VNĐ</span>
          </div>
          <div className="flex gap-1.5">
            <button onClick={() => window.open(`https://m.me/uhmdz?text=Tôi muốn mua mã sản phẩm: #${asset.id.toString().padStart(3, '0')}`, '_blank')} className="p-1.5 bg-white/5 hover:bg-cyan-500/20 rounded-lg transition-all border border-white/10 text-cyan-400 hover:scale-110 active:scale-95"><MessageCircle size={13} /></button>
            <button onClick={() => setPreviewImage(asset.image)} className="px-3 py-1.5 bg-gradient-to-r from-cyan-500/80 to-purple-600/80 hover:from-cyan-500 hover:to-purple-600 rounded-lg text-[7px] font-black uppercase tracking-[0.2em] transition-all shadow-lg active:scale-95">View</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const LogoDetailCard = ({ asset, index, setPreviewImage }: any) => {
  const isActuallyMotion = asset.isMotion || asset.image.toLowerCase().includes('.gif');
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, delay: index * 0.03 }}
      className="bg-[#0f1021] border border-white/5 rounded-2xl overflow-hidden group hover:border-white/20 transition-all duration-300 flex flex-col relative hover:shadow-[0_15px_40px_rgba(255,255,255,0.05)]"
    >
      <div className="relative aspect-video overflow-hidden bg-black/20">
        <img src={asset.image} alt={asset.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 will-change-transform" />
        
        {/* Top edge light effect */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {/* Top Badges */}
        <div className="absolute top-2 left-2">
          <div className={`px-2 py-0.5 rounded-md border flex items-center gap-1 ${isActuallyMotion ? 'bg-fuchsia-600/30 border-fuchsia-500/40' : 'bg-cyan-600/30 border-cyan-500/40'} backdrop-blur-sm shadow-sm`}>
            <div className={`w-1 h-1 rounded-full ${isActuallyMotion ? 'bg-fuchsia-400' : 'bg-cyan-400'}`} />
            <span className={`text-[7px] font-black uppercase tracking-widest ${isActuallyMotion ? 'text-fuchsia-200' : 'text-cyan-200'}`}>
              {isActuallyMotion ? 'Motion' : 'Static'}
            </span>
          </div>
        </div>

        <div className="absolute top-2 right-2 bg-black/40 backdrop-blur-sm border border-white/5 px-2 py-0.5 rounded text-white/60 font-black text-[8px]">
          #{asset.id.toString().padStart(3, '0')}
        </div>

        {/* Bottom Image Accents */}
        <div className="absolute bottom-2 left-2">
          <div className={`w-6 h-6 rounded bg-black/40 backdrop-blur-sm flex items-center justify-center border border-white/10`}>
            <span className="text-white font-black text-[9px] italic">{isActuallyMotion ? 'Ae' : 'Ps'}</span>
          </div>
        </div>

        <div className="absolute bottom-2 left-1/2 -translate-x-1/2">
          <div className="relative px-3 py-0.5 bg-black/40 backdrop-blur-sm border border-white/10 rounded-full flex items-center justify-center overflow-hidden">
            <span className="text-[6px] font-black italic tracking-tighter text-white uppercase whitespace-nowrap">Uhm Service</span>
          </div>
        </div>
      </div>
      
      <div className="p-2 flex flex-col gap-1.5 flex-1">
        <div className="space-y-0">
          <h3 className="font-extrabold text-[12px] text-white tracking-tight leading-tight line-clamp-1 group-hover:text-cyan-400 transition-colors uppercase">{asset.title}</h3>
          <p className="text-white/30 text-[7px] font-black uppercase tracking-[0.12em]">{asset.subtitle}</p>
        </div>

        <div className="mt-auto flex items-center justify-between pt-0.5">
          <div className="flex flex-col">
            <span className="text-[6px] text-white/20 font-black uppercase tracking-widest leading-none mb-0.5">Thương lượng</span>
            <span className="text-[13px] font-black text-white/90 group-hover:text-cyan-400 transition-colors">
              {asset.price} <span className="text-[8px] text-white/40">VNĐ</span>
            </span>
          </div>
          <div className="flex gap-1">
            <button 
              onClick={() => window.open(`https://m.me/uhmdz?text=Tôi muốn mua mã sản phẩm: #${asset.id.toString().padStart(3, '0')}`, `_blank`)}
              className="w-8 h-8 bg-white/5 hover:bg-white/10 border border-white/5 rounded-lg flex items-center justify-center transition-all group/btn"
              title="Chat với chúng tôi"
            >
              <MessageCircle size={14} className="text-cyan-400/80 transition-transform group-hover/btn:scale-110" />
            </button>
            <button 
              onClick={() => setPreviewImage(asset.image)}
              className="px-3 h-8 bg-gradient-to-r from-cyan-500/90 to-purple-600/90 hover:from-cyan-500 hover:to-purple-600 rounded-lg text-[7px] font-black uppercase tracking-[0.1em] text-white transition-all active:scale-95 flex items-center justify-center"
            >
              Xem
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};


export const Header = ({ onMenuClick }: { onMenuClick: () => void }) => (
  <header className="p-4 md:p-6 flex items-center justify-between border-b border-white/5 backdrop-blur-md z-30">
    <div className="flex items-center gap-3">
      <button onClick={onMenuClick} className="md:hidden p-2 -ml-2 text-white/70 hover:text-white rounded-lg transition-all"><Menu size={20} /></button>
      <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center shadow-lg"><Palette className="text-white" size={18} /></div>
      <h1 className="text-xl md:text-3xl font-bold">Uhm <span className="neon-text-cyan">SP</span></h1>
    </div>
    <div className="hidden md:flex items-center gap-8 glass-darker px-8 py-2 rounded-full border border-white/10">
      {['Home', 'Assets', 'Freelancers', 'Pricing'].map((item) => (
        <a key={item} href="#" className={`text-sm font-medium transition-colors ${item === 'Home' ? 'text-cyan-400' : 'text-white/70 hover:text-white'}`}>{item}</a>
      ))}
    </div>
    <div className="flex items-center gap-2 md:gap-4">
      <button className="hidden sm:block px-6 py-2 rounded-full border border-white/20 text-xs md:text-sm hover:bg-white/10 transition-all font-medium">Login</button>
      <button className="px-6 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-xs md:text-sm font-bold hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all">Sign Up</button>
    </div>
  </header>
);
