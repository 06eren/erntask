import React from 'react'
import { 
  LayoutDashboard, ListTodo, FolderKanban, Users, StickyNote,
  Wallet, Receipt, PieChart,
  Globe, Search, Server, ShieldAlert,
  Clock, ServerCrash, HardDrive,
  Settings
} from 'lucide-react'
import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp } from 'react-icons/fa'

const openExternal = (url) => {
  if (typeof window !== 'undefined' && window.ipc) {
    window.ipc.send('open-external', url)
  }
}

export default function Sidebar({ activeTab, setActiveTab }) {
  const menuGroups = [
    {
      title: "Genel",
      items: [
        { id: 'pano', label: 'Pano', icon: <LayoutDashboard size={18} /> },
        { id: 'gorev', label: 'Görev Panosu', icon: <ListTodo size={18} /> },
        { id: 'projeler', label: 'Projelerim', icon: <FolderKanban size={18} /> },
        { id: 'musteri', label: 'Müşteri Revizyon', icon: <Users size={18} /> },
        { id: 'notlar', label: 'Not Odası', icon: <StickyNote size={18} /> },
      ]
    },
    {
      title: "Muhasebe",
      items: [
        { id: 'gelirler', label: 'Gelirler', icon: <Wallet size={18} /> },
        { id: 'giderler', label: 'Giderler', icon: <Receipt size={18} /> },
        { id: 'ozet', label: 'Özet', icon: <PieChart size={18} /> },
      ]
    },
    {
      title: "Sorgulama",
      items: [
        { id: 'domain-sorgu', label: 'Domain Sorgulama', icon: <Globe size={18} /> },
        { id: 'whois-sorgu', label: 'Whois Sorgulama', icon: <Search size={18} /> },
        { id: 'vps-sorgu', label: 'VPS/VDS Sorgulama', icon: <Server size={18} /> },
        { id: 'acik-sorgu', label: 'Açık Sorgulama', icon: <ShieldAlert size={18} /> },
      ]
    },
    {
      title: "Yönetim",
      items: [
        { id: 'domain-zaman', label: 'Domain Zamanı', icon: <Clock size={18} /> },
        { id: 'vps-zaman', label: 'VPS Zamanı', icon: <ServerCrash size={18} /> },
        { id: 'vds-zaman', label: 'VDS Zamanı', icon: <HardDrive size={18} /> },
      ]
    }
  ]

  const quickLinks = [
    { label: 'Github', icon: <FaGithub size={16} />, url: 'https://github.com' },
    { label: 'LinkedIn', icon: <FaLinkedin size={16} />, url: 'https://linkedin.com' },
    { label: 'Instagram', icon: <FaInstagram size={16} />, url: 'https://instagram.com' },
    { label: 'Whatsapp', icon: <FaWhatsapp size={16} />, url: 'https://whatsapp.com' },
  ]

  return (
    <div className="sidebar-wrapper w-64 h-full flex flex-col no-drag text-white bg-gradient-to-b from-[#090d16] via-[#0f172a] to-[#090d16] border-r border-slate-800/60 shadow-2xl overflow-hidden relative z-20 font-sans not-italic">
      
      {/* Logo Area & Neon Glow */}
      <div className="flex items-center justify-center pt-10 pb-8 shrink-0 drag relative">
        <div className="absolute w-28 h-28 bg-emerald-500/30 blur-3xl rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0"></div>
        <div className="relative w-16 h-16 flex items-center justify-center drop-shadow-[0_0_25px_rgba(16,185,129,0.7)] z-10">
          <img src="/logo.png" alt="Logo" className="w-full h-full object-contain pointer-events-none" />
        </div>
      </div>

      {/* Scrollable Menu Area */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 custom-scrollbar">
        {menuGroups.map((group, i) => (
          <div key={i} className="mb-5">
            {/* Category Header */}
            <div className="flex items-center gap-2 mb-2 px-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
              <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest not-italic">{group.title}</h3>
            </div>
            
            {/* Premium Divider */}
            <div className="h-[1px] w-full bg-gradient-to-r from-slate-800 to-transparent mb-3"></div>
            
            <div className="flex flex-col gap-1.5">
              {group.items.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`sidebar-item group flex items-center justify-between px-3 py-3 rounded-xl transition-all duration-300 ease-in-out cursor-pointer relative overflow-hidden ${
                      isActive 
                        ? 'sidebar-item-active bg-emerald-500/[0.08] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.02)]' 
                        : 'text-slate-400 hover:text-white hover:bg-white/[0.03]'
                    }`}
                  >
                    {/* Active State Left Border & Glow */}
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 h-[60%] w-[3px] rounded-r-full bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.9)]"></div>
                    )}
                    
                    <div className="flex items-center gap-3 relative z-10 pl-1">
                      <span className={`transition-colors duration-300 ${isActive ? 'text-emerald-400' : 'group-hover:text-emerald-400'}`}>
                        {item.icon}
                      </span>
                      <span className="text-sm font-medium tracking-wide not-italic">{item.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* Hızlı Araçlar */}
        <div className="mt-6 mb-2">
          {/* Category Header */}
          <div className="flex items-center gap-2 mb-2 px-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
            <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest not-italic">Araçlar</h3>
          </div>
          <div className="h-[1px] w-full bg-gradient-to-r from-slate-800 to-transparent mb-3"></div>

          <div className="flex flex-col gap-1.5">
            <div 
              onClick={() => setActiveTab('sistem-ayarlari')}
              className={`sidebar-item group flex items-center justify-between px-3 py-3 rounded-xl transition-all duration-300 ease-in-out cursor-pointer relative overflow-hidden ${
                activeTab === 'sistem-ayarlari' 
                  ? 'sidebar-item-active bg-emerald-500/[0.08] text-white' 
                  : 'text-slate-400 hover:text-white hover:bg-white/[0.03]'
              }`}
            >
              {activeTab === 'sistem-ayarlari' && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 h-[60%] w-[3px] rounded-r-full bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.9)]"></div>
              )}
              <div className="flex items-center gap-3 relative z-10 pl-1">
                <span className={`transition-colors duration-300 ${activeTab === 'sistem-ayarlari' ? 'text-emerald-400' : 'group-hover:text-emerald-400'}`}>
                  <Settings size={18} />
                </span>
                <span className="text-sm font-medium tracking-wide not-italic">Sistem Ayarları</span>
              </div>
            </div>

            {/* Bağlantılar */}
            <div className="px-1 py-3 mt-2">
              <div className="flex justify-between items-center bg-black/40 rounded-xl p-2 border border-slate-800/60 shadow-inner">
                {quickLinks.map((link, i) => (
                  <button
                    key={i}
                    onClick={() => openExternal(link.url)}
                    title={link.label}
                    className="p-2.5 rounded-lg hover:bg-slate-800/80 hover:text-emerald-400 transition-colors text-slate-500 cursor-pointer"
                  >
                    {link.icon}
                  </button>
                ))}
              </div>
            </div>

            {/* Canlı Sistem Durumu */}
            <div className="sidebar-status-box mt-4 px-4 py-4 rounded-xl border border-slate-800/40 bg-slate-900/40 shadow-sm flex items-start gap-4">
              <div className="relative mt-1">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 absolute top-0 left-0 animate-ping opacity-75"></div>
              </div>
              <div className="flex flex-col text-[10px] text-slate-400 font-mono tracking-tight leading-[1.4] space-y-1 not-italic">
                <div>SYS_STATUS: <span className="text-emerald-500 font-bold ml-1">OPERATIONAL</span></div>
                <div>DB_LINK: <span className="text-emerald-500 font-bold ml-1">ACTIVE</span></div>
                <div>NODE_ENV: <span className="text-blue-400 font-bold ml-1">PRODUCTION</span></div>
              </div>
            </div>

          </div>
        </div>

        {/* Padding for bottom */}
        <div className="h-8"></div>
      </div>
    </div>
  )
}
