import { motion, AnimatePresence } from "motion/react";
import { 
  Palette, 
  Search, 
  ArrowRight,
  ArrowUpRight,
  Twitter,
  Instagram,
  Linkedin,
  Cpu,
  Zap,
  X,
  Users,
  Award,
} from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import { SIDEBAR_ITEMS, ALL_ASSETS } from "./constants";
import { 
  FloatingIcon, 
  FeatureCard, 
  AICard, 
  AssetCard, 
  LogoDetailCard,
  Header 
} from "./components/UIComponents";

export default function App() {
  const [view, setView] = useState<'home' | 'logo-view'>('home');
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateAI = () => {
    if (isGenerating) return;
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 3000);
  };

  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName !== 'INPUT' && target.tagName !== 'TEXTAREA') e.preventDefault();
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'C')) || (e.ctrlKey && e.key === 'U')) {
        e.preventDefault();
      }
    };
    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const filteredAssets = useMemo(() => {
    return ALL_ASSETS.filter(asset => {
      // LOGO assets are specialized for the "logo-view" only. 
      // We hide them from the regular Home gallery to avoid duplication and clutter.
      if (asset.category.toUpperCase() === 'LOGO') return false;

      const matchesCategory = activeTab === 'all' || asset.category.toLowerCase() === activeTab.toLowerCase();
      const query = searchQuery.toLowerCase().trim();
      if (!query) return matchesCategory;
      const isIdSearch = query.startsWith('#');
      const searchIdStr = isIdSearch ? query.slice(1) : query;
      const matchesId = asset.id.toString().includes(searchIdStr);
      const matchesText = asset.title.toLowerCase().includes(query) || asset.subtitle.toLowerCase().includes(query);
      return matchesCategory && (matchesId || matchesText);
    });
  }, [activeTab, searchQuery]);

  return (
    <div className="min-h-screen font-sans bg-[#08081a] relative overflow-hidden flex flex-col items-center p-2 md:p-4">
      {/* Restored Ambient Background Glows */}
      <div className="fixed top-[-10%] left-[-5%] w-[60%] h-[60%] bg-purple-600/[0.12] blur-[140px] rounded-full pointer-events-none will-change-[opacity]" />
      <div className="fixed bottom-[-10%] right-[-5%] w-[65%] h-[65%] bg-cyan-600/[0.12] blur-[150px] rounded-full pointer-events-none will-change-[opacity]" />
      <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] bg-indigo-500/[0.04] blur-[160px] rounded-full pointer-events-none" />
      
      {/* Subtle pulse for environmental depth */}
      <div className="fixed top-1/4 right-1/4 w-[40%] h-[40%] bg-blue-500/[0.08] blur-[120px] rounded-full pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />
      
      {/* Sidebar Overlay - Mobile */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsMobileMenuOpen(false)} className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-sm md:hidden" />
            <motion.div initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }} className="fixed top-0 left-0 bottom-0 w-72 z-[120] bg-white/5 backdrop-blur-xl border-r border-white/10 p-6 md:hidden flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center shadow-lg"><Palette className="text-white" size={18} /></div>
                  <h1 className="text-xl font-bold">Uhm <span className="neon-text-cyan">SP</span></h1>
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-white/50"><X size={20} /></button>
              </div>
              <div className="flex flex-col gap-1 border-b border-white/10 pb-4">
                {['Home', 'Assets', 'Freelancers', 'Pricing'].map(l => (
                  <button key={l} onClick={() => setIsMobileMenuOpen(false)} className="flex px-4 py-2 text-sm text-white/60 hover:text-white transition-colors">{l}</button>
                ))}
              </div>
              <div className="flex flex-col gap-1 overflow-y-auto">
                <span className="px-4 text-[10px] uppercase tracking-widest text-white/30 font-bold mb-2">Categories</span>
                {SIDEBAR_ITEMS.map(item => {
                  const Icon = item.icon;
                  const isActive = view === 'home' && activeTab === item.id;
                  return (
                    <button 
                      key={item.id} 
                      onClick={() => { 
                        setView('home');
                        setActiveTab(item.id); 
                        setIsMobileMenuOpen(false); 
                      }} 
                      className={`flex items-center justify-between px-4 py-3 rounded-xl group relative overflow-hidden transition-all ${isActive ? 'text-white' : 'text-white/50 hover:text-white hover:bg-white/5'}`}
                    >
                      {isActive && (
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-white/10 rounded-xl" />
                      )}
                      <div className="flex items-center gap-3 relative z-10">
                        <Icon size={16} className={isActive ? 'text-cyan-400' : ''} />
                        <span className="text-[11px] font-bold uppercase tracking-wider">{item.label}</span>
                      </div>
                      <div className="flex gap-1 relative z-10">
                        {item.hasMotion && <div className="w-1.5 h-1.5 rounded-full bg-fuchsia-400 animate-pulse" />}
                        {item.hasStatic && <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
                      </div>
                    </button>
                  );
                })}
              </div>
              <AICard isGenerating={isGenerating} onGenerate={handleGenerateAI} onSwitchView={() => setView('logo-view')} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {previewImage && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPreviewImage(null)} className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl cursor-zoom-out">
            <div className="relative max-w-full max-h-full overflow-hidden rounded-3xl">
              <img src={previewImage} className="max-w-full max-h-[80vh] rounded-3xl shadow-2xl border border-white/20 object-contain" alt="Preview" />
              <div className="absolute inset-0 pointer-events-none opacity-[0.2] flex flex-wrap gap-12 overflow-hidden items-center justify-center">
                {Array.from({ length: 30 }).map((_, i) => <span key={i} className="text-[14px] font-black uppercase rotate-[-25deg] text-white">uhmsp</span>)}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <FloatingIcon icon={Cpu} color="text-blue-400" top="15%" left="25%" delay={0} />
      <FloatingIcon icon={Zap} color="text-yellow-400" top="40%" right="15%" delay={2} />

      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-[1400px] glass rounded-[24px] md:rounded-[32px] overflow-hidden relative z-10 border border-white/10 shadow-2xl flex flex-col">
        <Header onMenuClick={() => setIsMobileMenuOpen(true)} />

        <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
          <aside className="hidden md:flex w-64 lg:w-72 p-4 flex-col gap-6 shrink-0">
            <div className="glass-darker rounded-[24px] p-2 border border-white/10 space-y-1">
              {SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = view === 'home' && activeTab === item.id;
                return (
                  <button 
                    key={item.id} 
                    onClick={() => {
                      setView('home');
                      setActiveTab(item.id);
                    }} 
                    className={`flex items-center justify-between w-full px-4 py-3 rounded-2xl transition-all group relative overflow-hidden ${isActive ? 'text-white font-bold' : 'text-white/50 hover:text-white hover:bg-white/5'}`}
                  >
                    {isActive && (
                      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-white/10 rounded-2xl" />
                    )}
                    <div className="flex items-center gap-4 relative z-10">
                      <Icon size={18} className={isActive ? 'text-cyan-400' : 'group-hover:text-white transition-colors'} />
                      <span className="text-[11px] uppercase tracking-wider">{item.label}</span>
                    </div>
                    <div className="flex gap-1 relative z-10">
                      {item.hasMotion && (
                        <div className="w-1.5 h-1.5 rounded-full bg-fuchsia-400 shadow-[0_0_8px_rgba(232,121,249,0.8)] animate-pulse" title="Motion Assets Available" />
                      )}
                      {item.hasStatic && (
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" title="Static Assets Available" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
            <AICard isGenerating={isGenerating} onGenerate={handleGenerateAI} onSwitchView={() => setView('logo-view')} isDesktop />
            <div className="mt-auto glass-darker p-4 rounded-2xl border border-white/5 text-[10px] text-white/30 font-medium">Global Distribution network active.</div>
          </aside>

          <main className="flex-1 flex flex-col overflow-y-auto px-4 md:px-6 pt-2 pb-8 gap-6">
            <AnimatePresence mode="wait">
              {view === 'home' ? (
                <motion.div key="home-view" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="flex flex-col gap-6">
                  <section className="relative py-8 px-4 glass-darker rounded-[24px] border border-white/5 flex flex-col items-center gap-6">
                    <div className="relative w-full max-w-xl group">
                      <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-[20px] blur-md opacity-0 group-hover:opacity-100 transition-all duration-500" />
                      <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search assets, IDs..." className="relative w-full bg-[#0d0d21]/80 backdrop-blur-md border border-white/10 rounded-2xl py-4 px-6 text-sm focus:border-cyan-500/50 transition-all outline-none" />
                      <button className="absolute right-2 top-2 bottom-2 bg-gradient-to-r from-cyan-400 to-blue-600 rounded-xl px-6 flex items-center gap-2 font-black uppercase text-[10px] tracking-[0.2em] shadow-[0_0_15px_rgba(34,211,238,0.4)] hover:shadow-[0_0_20px_rgba(34,211,238,0.6)] transition-all active:scale-95"><Search size={14} className="stroke-[3]" /> Search</button>
                    </div>
                    <p className="text-white/30 text-[10px] uppercase font-black tracking-[0.3em] text-center max-w-md leading-relaxed">Explore millions of high-quality assets and connect with top creative professionals worldwide.</p>
                  </section>

                  <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <FeatureCard icon={Palette} number="01" title="Chất lượng cao" description="Sản phẩm thiết kế chuyên nghiệp." color="text-yellow-400" bgColor="bg-yellow-400/10" />
                    <FeatureCard icon={Users} number="02" title="Hỗ trợ nhanh" description="Giải đáp thắc mắc 24/7." color="text-cyan-400" bgColor="bg-cyan-400/10" />
                    <FeatureCard icon={Award} number="03" title="Uy tín" description="Nhiều năm kinh nghiệm." color="text-purple-400" bgColor="bg-purple-400/10" />
                  </section>

                  <section className="space-y-6">
                    <div className="flex items-center justify-between border-b border-white/5 pb-4">
                      <h2 className="text-xl font-bold uppercase tracking-tighter flex items-center">
                        <span className="text-white/40 text-[10px] uppercase font-black tracking-[0.2em] mr-4">Category:</span>
                        <span className="neon-text-cyan drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">{activeTab}</span>
                      </h2>
                      <div className="flex gap-4">
                        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20">
                          <div className="w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_8px_rgba(192,38,211,0.8)]" />
                          <span className="text-[9px] font-black uppercase text-purple-300 tracking-widest">Motion</span>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
                          <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                          <span className="text-[9px] font-black uppercase text-cyan-300 tracking-widest">Static</span>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                      {filteredAssets.map((asset, index) => (
                        <AssetCard key={asset.id} asset={asset} index={index} setPreviewImage={setPreviewImage} />
                      ))}
                    </div>
                    <div className="flex justify-center"><button onClick={() => setActiveTab('all')} className="flex items-center gap-2 bg-white/5 border border-white/10 px-8 py-3 rounded-2xl text-sm font-bold hover:bg-white/10 transition-all">Browse All Assets <ArrowRight size={16} /></button></div>
                  </section>
                </motion.div>
              ) : (
                <motion.div key="logo-view" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.02 }} className="flex flex-col gap-8">
                  <header className="flex items-center justify-between bg-purple-600/10 border border-purple-500/20 p-6 rounded-[24px] backdrop-blur-md">
                    <div className="flex flex-col gap-1">
                      <h2 className="text-2xl font-black uppercase tracking-tighter text-purple-400 drop-shadow-[0_0_10px_rgba(168,85,247,0.4)]">Premium Logo Designer</h2>
                      <p className="text-[10px] text-white/40 uppercase font-black tracking-[0.3em]">Specialized AI Generation & Vector Crafts</p>
                    </div>
                    <button onClick={() => setView('home')} className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">
                      <X size={14} /> Back Home
                    </button>
                  </header>

                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {ALL_ASSETS.filter(a => a.category.toUpperCase() === 'LOGO').map((asset, index) => (
                      <LogoDetailCard key={asset.id} asset={asset} index={index} setPreviewImage={setPreviewImage} />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <footer className="mt-auto pt-10 pb-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex gap-6 text-[10px] text-white/40 uppercase font-bold tracking-widest">
                <a href="#">About</a><a href="#">Contact</a><a href="#">Terms</a>
              </div>
              <div className="flex gap-4 text-white/40">
                <Twitter size={18} /><Instagram size={18} /><Linkedin size={18} />
              </div>
            </footer>
          </main>
        </div>
      </motion.div>
    </div>
  );
}
