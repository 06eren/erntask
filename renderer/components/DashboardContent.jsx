import React, { useState, useEffect, useCallback } from 'react'
import { Plus, Trash2, Clock, ChevronRight, AlertCircle, Loader2, X, User, FileText, ArrowRight, Calendar, Play, Pause, RotateCcw, Check, Search, SlidersHorizontal, CheckSquare } from 'lucide-react'

const PRIORITY_CARD_CONFIG = {
  acil: {
    borderLeft: 'border-l-4 border-l-red-500',
    badge: 'bg-red-500/10 text-red-400 border border-red-500/30',
    glow: 'hover:shadow-[0_0_20px_rgba(239,68,68,0.08)] hover:bg-red-500/[0.01]',
    label: 'Acil'
  },
  yuksek: {
    borderLeft: 'border-l-4 border-l-amber-500',
    badge: 'bg-amber-500/10 text-amber-400 border border-amber-500/30',
    glow: 'hover:bg-amber-500/[0.01]',
    label: 'Yüksek'
  },
  normal: {
    borderLeft: 'border-l-4 border-l-blue-500',
    badge: 'bg-blue-500/10 text-blue-400 border border-blue-500/30',
    glow: 'hover:bg-blue-500/[0.01]',
    label: 'Orta'
  },
  dusuk: {
    borderLeft: 'border-l-4 border-l-slate-500',
    badge: 'bg-slate-500/10 text-slate-400 border border-slate-500/30',
    glow: 'hover:bg-slate-500/[0.01]',
    label: 'Düşük'
  }
}

const DEVELOPER_AVATARS = {
  'Eren Aksu': { initials: 'EA', color: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30' },
  'Oğuzhan Kaya': { initials: 'OK', color: 'bg-sky-500/20 text-sky-400 border-sky-500/30' },
  'Selin Demir': { initials: 'SD', color: 'bg-pink-500/20 text-pink-400 border-pink-500/30' },
  'Mert Yılmaz': { initials: 'MY', color: 'bg-amber-500/20 text-amber-400 border-amber-500/30' }
}

function GorevKarti({ is, onDurumDegistir, onSil, durumlar, draggingCardId, setDraggingCardId, onClick }) {
  const pCfg = PRIORITY_CARD_CONFIG[is.oncelik] || PRIORITY_CARD_CONFIG.normal
  const siradaki = durumlar.find(d => d !== is.durum && durumlar.indexOf(d) > durumlar.indexOf(is.durum))
  const formattedDate = is.created_at ? is.created_at.split(' ')[0] : ''
  const isDragging = draggingCardId === is.id

  const handleDragStart = (e) => {
    setDraggingCardId(is.id)
    e.dataTransfer.setData('text/plain', is.id.toString())
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragEnd = () => {
    setDraggingCardId(null)
  }

  // Parse checklist to show progress
  let checklistItems = []
  try {
    checklistItems = JSON.parse(is.checklist || '[]')
  } catch(e) {}
  const doneCount = checklistItems.filter(i => i.done).length
  const totalCount = checklistItems.length

  const devInfo = DEVELOPER_AVATARS[is.gelistirici]

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={onClick}
      className={`group relative bg-slate-900/60 backdrop-blur-sm border rounded-xl p-4 pl-3 hover:border-white/10 transition-all duration-300 hover:-translate-y-1 cursor-grab active:cursor-grabbing ${pCfg.borderLeft} ${
        isDragging 
          ? 'border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.4)] scale-105 rotate-2' 
          : 'border-white/5 ' + pCfg.glow
      }`}
    >
      {/* Top Tag & Delete */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 uppercase tracking-wide">
          {is.kategori || 'Genel'}
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation()
            onSil(is.id)
          }}
          className="opacity-0 group-hover:opacity-100 p-1 rounded-lg hover:bg-red-500/20 text-slate-600 hover:text-red-400 transition-all shrink-0"
        >
          <Trash2 size={13} />
        </button>
      </div>

      {/* Title */}
      <h3 className="text-white font-semibold text-sm leading-tight flex-1 mb-2 group-hover:text-emerald-400 transition-colors">
        {is.baslik}
      </h3>

      {/* Description */}
      {is.aciklama && (
        <p className="text-slate-400 text-xs leading-relaxed mb-3.5 line-clamp-2">{is.aciklama}</p>
      )}

      {/* Checklist Indicator & Priority Badge */}
      <div className="flex items-center justify-between mb-4">
        <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${pCfg.badge}`}>
          <AlertCircle size={9} />
          {pCfg.label}
        </span>
        {totalCount > 0 && (
          <span className="text-[10px] text-slate-500 font-mono font-bold flex items-center gap-1">
            <CheckSquare size={10} className="text-slate-600" />
            {doneCount}/{totalCount}
          </span>
        )}
      </div>

      {/* Premium Divider */}
      <div className="h-[1px] w-full bg-gradient-to-r from-white/5 via-white/5 to-transparent mb-3.5"></div>

      {/* Footer Area */}
      <div className="flex items-center justify-between gap-2">
        {/* Date */}
        <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
          <Calendar size={11} className="text-slate-600" />
          <span>{formattedDate}</span>
        </div>
        
        {/* Developer Avatar */}
        {devInfo ? (
          <div 
            title={is.gelistirici}
            className={`w-6 h-6 rounded-full border text-[9px] font-black flex items-center justify-center shadow-md select-none shrink-0 ${devInfo.color}`}
          >
            {devInfo.initials}
          </div>
        ) : (
          <div 
            title="Atanmamış"
            className="w-6 h-6 rounded-full border border-dashed border-slate-700 bg-slate-900/50 text-[10px] text-slate-500 hover:text-slate-300 hover:border-slate-500 transition-colors flex items-center justify-center shrink-0"
          >
            +
          </div>
        )}
      </div>

      {/* Move button */}
      {siradaki && (
        <div className="mt-3.5">
          <button
            onClick={(e) => {
              e.stopPropagation()
              onDurumDegistir(is.id, siradaki)
            }}
            className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-slate-800/0 border border-slate-800/0 hover:bg-slate-800/60 hover:border-slate-700/60 text-slate-600 hover:text-slate-300 text-[11px] font-medium transition-all duration-200 group/btn"
          >
            <ArrowRight size={11} className="group-hover/btn:translate-x-0.5 transition-transform" />
            {DURUM_CONFIG[siradaki].label}'e Taşı
          </button>
        </div>
      )}
    </div>
  )
}

function GorevDetayDrawer({ gorev, onKapat, onUpdate, loadData }) {
  const [items, setItems] = useState([])
  const [newItemText, setNewItemText] = useState('')
  
  // Timer States
  const [seconds, setSeconds] = useState(0)
  const [timerRunning, setTimerRunning] = useState(false)

  useEffect(() => {
    if (gorev) {
      setItems(JSON.parse(gorev.checklist || '[]'))
    }
  }, [gorev])

  useEffect(() => {
    let interval = null
    if (timerRunning) {
      interval = setInterval(() => {
        setSeconds(prev => prev + 1)
      }, 1000)
    } else {
      clearInterval(interval)
    }
    return () => clearInterval(interval)
  }, [timerRunning])

  if (!gorev) return null

  const toggleItem = async (index) => {
    const updated = [...items]
    updated[index].done = !updated[index].done
    setItems(updated)
    await window.db.isler.update({ id: gorev.id, checklist: JSON.stringify(updated) })
    loadData()
  }

  const addItem = async (e) => {
    e.preventDefault()
    if (!newItemText.trim()) return
    const updated = [...items, { text: newItemText.trim(), done: false }]
    setItems(updated)
    setNewItemText('')
    await window.db.isler.update({ id: gorev.id, checklist: JSON.stringify(updated) })
    loadData()
  }

  const deleteItem = async (index) => {
    const updated = items.filter((_, idx) => idx !== index)
    setItems(updated)
    await window.db.isler.update({ id: gorev.id, checklist: JSON.stringify(updated) })
    loadData()
  }

  const formatTime = (secs) => {
    const h = Math.floor(secs / 3600).toString().padStart(2, '0')
    const m = Math.floor((secs % 3600) / 60).toString().padStart(2, '0')
    const s = (secs % 60).toString().padStart(2, '0')
    return `${h}:${m}:${s}`
  }

  const doneCount = items.filter(i => i.done).length
  const totalCount = items.length
  const progressPercent = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-end" onClick={onKapat}>
      <div 
        className="w-[520px] h-full bg-[#0b0f19]/95 border-l border-white/5 backdrop-blur-xl p-8 flex flex-col justify-between shadow-2xl relative animate-slide-in-right"
        onClick={e => e.stopPropagation()}
      >
        {/* Scrollable Container */}
        <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-white/5">
            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 uppercase tracking-wider">
              {gorev.kategori || 'Genel'}
            </span>
            <button onClick={onKapat} className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-500 hover:text-white transition-colors">
              <X size={16} />
            </button>
          </div>

          {/* Title */}
          <div>
            <label className="text-[9px] uppercase font-bold text-slate-500 tracking-wider block mb-1">Görev Başlığı</label>
            <h2 className="text-white font-black text-xl tracking-tight leading-snug">{gorev.baslik}</h2>
          </div>

          {/* Metadata Selector Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[9px] uppercase font-bold text-slate-500 tracking-wider block mb-1">Geliştirici</label>
              <select
                value={gorev.gelistirici || ''}
                onChange={async (e) => {
                  const val = e.target.value
                  await window.db.isler.update({ id: gorev.id, gelistirici: val })
                  onUpdate({ ...gorev, gelistirici: val })
                  loadData()
                }}
                className="bg-slate-900 border border-white/5 rounded-xl px-3 py-2 text-white text-xs w-full outline-none focus:border-emerald-500/50"
              >
                <option value="">Atanmamış</option>
                <option value="Eren Aksu">Eren Aksu (EA)</option>
                <option value="Oğuzhan Kaya">Oğuzhan Kaya (OK)</option>
                <option value="Selin Demir">Selin Demir (SD)</option>
                <option value="Mert Yılmaz">Mert Yılmaz (MY)</option>
              </select>
            </div>
            <div>
              <label className="text-[9px] uppercase font-bold text-slate-500 tracking-wider block mb-1">Teknoloji / Kategori</label>
              <select
                value={gorev.kategori || ''}
                onChange={async (e) => {
                  const val = e.target.value
                  await window.db.isler.update({ id: gorev.id, kategori: val })
                  onUpdate({ ...gorev, kategori: val })
                  loadData()
                }}
                className="bg-slate-900 border border-white/5 rounded-xl px-3 py-2 text-white text-xs w-full outline-none focus:border-emerald-500/50"
              >
                <option value="">Kategori Seç...</option>
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Database">Database</option>
                <option value="Bug Fix">Bug Fix</option>
                <option value="Revizyon">Revizyon</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="text-[9px] uppercase font-bold text-slate-500 tracking-wider block mb-1.5">Teknik Açıklama</label>
            <div className="bg-slate-950/40 border border-white/5 rounded-xl p-4 text-xs text-slate-300 leading-relaxed font-normal">
              {gorev.aciklama || 'Görevin açıklaması bulunmuyor.'}
            </div>
          </div>

          {/* Checklist Area */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Yapılacaklar Listesi ({doneCount}/{totalCount})</label>
              <span className="text-[10px] font-mono font-bold text-emerald-400">{progressPercent}%</span>
            </div>
            
            {/* Checklist Progress Bar */}
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full transition-all duration-300" style={{ width: `${progressPercent}%` }}></div>
            </div>

            {/* Checklist items */}
            <div className="space-y-1.5 pt-1.5">
              {items.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between bg-slate-950/20 border border-white/5 px-3 py-2 rounded-xl group/check">
                  <div className="flex items-center gap-2.5 cursor-pointer flex-1" onClick={() => toggleItem(idx)}>
                    <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                      item.done ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-700 hover:border-slate-600'
                    }`}>
                      {item.done && <Check size={10} strokeWidth={3} />}
                    </div>
                    <span className={`text-xs transition-colors ${item.done ? 'text-slate-500 line-through' : 'text-slate-300'}`}>
                      {item.text}
                    </span>
                  </div>
                  <button onClick={() => deleteItem(idx)} className="opacity-0 group-hover/check:opacity-100 p-1 hover:bg-red-500/10 text-slate-600 hover:text-red-400 rounded transition-all">
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>

            {/* Add Checklist Item Form */}
            <form onSubmit={addItem} className="flex gap-2 pt-1.5">
              <input
                type="text"
                value={newItemText}
                onChange={e => setNewItemText(e.target.value)}
                placeholder="Yeni yapılacak iş ekle..."
                className="flex-1 bg-slate-900 border border-white/5 rounded-xl px-3 py-2 text-white text-xs outline-none focus:border-emerald-500/50 placeholder-slate-600"
              />
              <button type="submit" className="p-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white flex items-center justify-center transition-colors shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                <Plus size={14} />
              </button>
            </form>
          </div>

          {/* Time Tracker Section */}
          <div className="bg-slate-900/30 border border-white/5 rounded-xl p-5 space-y-3">
            <label className="text-[9px] uppercase font-bold text-slate-500 tracking-wider block">Harcanan Süre Sayacı</label>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-mono font-black text-white tracking-wider">{formatTime(seconds)}</span>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setTimerRunning(!timerRunning)}
                  className={`p-2.5 rounded-full flex items-center justify-center transition-colors ${
                    timerRunning 
                      ? 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30' 
                      : 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  }`}
                  title={timerRunning ? 'Durdur' : 'Başlat'}
                >
                  {timerRunning ? <Pause size={14} /> : <Play size={14} />}
                </button>
                <button
                  onClick={() => {
                    setTimerRunning(false)
                    setSeconds(0)
                  }}
                  className="p-2.5 rounded-full bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 flex items-center justify-center transition-colors"
                  title="Sıfırla"
                >
                  <RotateCcw size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// PRIORITY_CARD_CONFIG is defined at the top of the file


const ONCELIK_CONFIG = {
  acil:   { label: 'Acil',   color: 'bg-red-500/20 text-red-400 border-red-500/30' },
  yuksek: { label: 'Yüksek', color: 'bg-amber-500/20 text-amber-400 border-amber-500/30' },
  normal: { label: 'Normal', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
  dusuk:  { label: 'Düşük',  color: 'bg-slate-500/20 text-slate-400 border-slate-500/30' },
}

const DURUM_CONFIG = {
  gelen: { label: 'Gelen İşler',     accent: 'border-blue-500',    glow: 'shadow-[0_0_20px_rgba(59,130,246,0.1)]',  dot: 'bg-blue-500',    header: 'from-blue-500/10' },
  devam: { label: 'Devam Eden İşler', accent: 'border-amber-500',   glow: 'shadow-[0_0_20px_rgba(245,158,11,0.1)]',  dot: 'bg-amber-500',   header: 'from-amber-500/10' },
  biten: { label: 'Biten İşler',     accent: 'border-emerald-500', glow: 'shadow-[0_0_20px_rgba(16,185,129,0.1)]', dot: 'bg-emerald-500', header: 'from-emerald-500/10' },
}

function IsFomu({ onKaydet, onKapat, musteriler }) {
  const [form, setForm] = useState({
    baslik: '', aciklama: '', musteri: '', oncelik: 'normal',
    durum: 'gelen', baslangic_tarihi: '', bitis_tarihi: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.baslik.trim()) return
    await onKaydet(form)
    onKapat()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm" onClick={onKapat}>
      <div className="bg-[#0f172a] border border-slate-700/60 rounded-2xl w-[480px] shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800/60 bg-gradient-to-r from-emerald-500/5 to-transparent">
          <h2 className="text-white font-bold text-base tracking-tight">Yeni İş Ekle</h2>
          <button onClick={onKapat} className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-500 hover:text-white transition-colors"><X size={16} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider block mb-1.5">Başlık *</label>
            <input
              autoFocus
              value={form.baslik}
              onChange={e => setForm({...form, baslik: e.target.value})}
              placeholder="İş başlığı..."
              className="w-full bg-slate-900/60 border border-slate-700/60 rounded-xl px-4 py-2.5 text-white text-sm outline-none focus:border-emerald-500/60 focus:shadow-[0_0_0_3px_rgba(16,185,129,0.08)] transition-all placeholder-slate-600"
            />
          </div>
          <div>
            <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider block mb-1.5">Açıklama</label>
            <textarea
              value={form.aciklama}
              onChange={e => setForm({...form, aciklama: e.target.value})}
              placeholder="İş açıklaması..."
              rows={3}
              className="w-full bg-slate-900/60 border border-slate-700/60 rounded-xl px-4 py-2.5 text-white text-sm outline-none focus:border-emerald-500/60 transition-all placeholder-slate-600 resize-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider block mb-1.5">Müşteri</label>
              <select
                value={form.musteri}
                onChange={e => setForm({...form, musteri: e.target.value})}
                className="w-full bg-slate-900/60 border border-slate-700/60 rounded-xl px-4 py-2.5 text-white text-sm outline-none focus:border-emerald-500/60 transition-all"
              >
                <option value="">Seç...</option>
                {musteriler.map(m => <option key={m.id} value={m.ad}>{m.ad}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider block mb-1.5">Öncelik</label>
              <select
                value={form.oncelik}
                onChange={e => setForm({...form, oncelik: e.target.value})}
                className="w-full bg-slate-900/60 border border-slate-700/60 rounded-xl px-4 py-2.5 text-white text-sm outline-none focus:border-emerald-500/60 transition-all"
              >
                {Object.entries(ONCELIK_CONFIG).map(([key, val]) => <option key={key} value={key}>{val.label}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider block mb-1.5">Başlangıç</label>
              <input type="date" value={form.baslangic_tarihi} onChange={e => setForm({...form, baslangic_tarihi: e.target.value})}
                className="w-full bg-slate-900/60 border border-slate-700/60 rounded-xl px-4 py-2.5 text-white text-sm outline-none focus:border-emerald-500/60 transition-all" />
            </div>
            <div>
              <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider block mb-1.5">Bitiş</label>
              <input type="date" value={form.bitis_tarihi} onChange={e => setForm({...form, bitis_tarihi: e.target.value})}
                className="w-full bg-slate-900/60 border border-slate-700/60 rounded-xl px-4 py-2.5 text-white text-sm outline-none focus:border-emerald-500/60 transition-all" />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onKapat} className="flex-1 py-2.5 rounded-xl border border-slate-700 text-slate-400 text-sm font-medium hover:bg-slate-800 transition-colors">İptal</button>
            <button type="submit" className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-sm font-bold hover:from-emerald-400 hover:to-teal-500 transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)]">Kaydet</button>
          </div>
        </form>
      </div>
    </div>
  )
}

function IsKarti({ is, onDurumDegistir, onSil, durumlar }) {
  const pCfg = PRIORITY_CARD_CONFIG[is.oncelik] || PRIORITY_CARD_CONFIG.normal
  const siradaki = durumlar.find(d => d !== is.durum && durumlar.indexOf(d) > durumlar.indexOf(is.durum))
  const formattedDate = is.created_at ? is.created_at.split(' ')[0] : ''

  const handleDragStart = (e) => {
    e.dataTransfer.setData('text/plain', is.id.toString())
    e.dataTransfer.effectAllowed = 'move'
  }

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className={`group relative bg-slate-900/60 backdrop-blur-sm border border-white/5 rounded-xl p-4 pl-3 hover:border-white/10 transition-all duration-300 hover:-translate-y-1 cursor-grab active:cursor-grabbing ${pCfg.borderLeft} ${pCfg.glow}`}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="text-white font-semibold text-sm leading-tight flex-1">{is.baslik}</h3>
        <button
          onClick={() => onSil(is.id)}
          className="opacity-0 group-hover:opacity-100 p-1 rounded-lg hover:bg-red-500/20 text-slate-600 hover:text-red-400 transition-all shrink-0"
        >
          <Trash2 size={13} />
        </button>
      </div>

      {/* Description */}
      {is.aciklama && (
        <p className="text-slate-400 text-xs leading-relaxed mb-3 line-clamp-2">{is.aciklama}</p>
      )}

      {/* Priority Badge */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${pCfg.badge}`}>
          <AlertCircle size={9} />
          {pCfg.label}
        </span>
      </div>

      {/* Premium Divider */}
      <div className="h-[1px] w-full bg-gradient-to-r from-white/5 via-white/5 to-transparent mb-3"></div>

      {/* Footer Area */}
      <div className="flex items-center justify-between gap-2 text-[10px] text-slate-500">
        <div className="flex items-center gap-1.5">
          <Calendar size={11} className="text-slate-500" />
          <span>{formattedDate}</span>
        </div>
        {is.musteri && (
          <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 tracking-wide">
            {is.musteri}
          </span>
        )}
      </div>

      {/* Move button */}
      {siradaki && (
        <div className="mt-3">
          <button
            onClick={() => onDurumDegistir(is.id, siradaki)}
            className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-slate-800/0 border border-slate-800/0 hover:bg-slate-800/60 hover:border-slate-700/60 text-slate-600 hover:text-slate-300 text-[11px] font-medium transition-all duration-200 group/btn"
          >
            <ArrowRight size={11} className="group-hover/btn:translate-x-0.5 transition-transform" />
            {DURUM_CONFIG[siradaki].label}'e Taşı
          </button>
        </div>
      )}
    </div>
  )
}

export default function DashboardContent({ activeTab }) {
  const [isler, setIsler] = useState({ gelen: [], devam: [], biten: [] })
  const [stats, setStats] = useState({ gelen: 0, devam: 0, biten: 0 })
  const [musteriler, setMusteriler] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [dragOverColumn, setDragOverColumn] = useState(null)
  
  // Tasks Manager / Filters states
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPriority, setSelectedPriority] = useState('all')
  const [selectedDeveloper, setSelectedDeveloper] = useState('all')
  const [seciliGorev, setSeciliGorev] = useState(null)
  const [draggingCardId, setDraggingCardId] = useState(null)

  const durumSirasi = ['gelen', 'devam', 'biten']

  const [currentTheme, setCurrentTheme] = useState('dark')

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentTheme(localStorage.getItem('app-theme') || 'dark')
    }
  }, [])

  const handleThemeChange = (newTheme) => {
    setCurrentTheme(newTheme)
    localStorage.setItem('app-theme', newTheme)
    if (newTheme === 'light') {
      document.documentElement.classList.add('light-theme')
    } else {
      document.documentElement.classList.remove('light-theme')
    }
  }

  const loadData = useCallback(async () => {
    try {
      if (!window.db) {
        setLoading(false)
        return
      }
      const [tm, st, ms] = await Promise.all([
        window.db.isler.getAll(),
        window.db.isler.stats(),
        window.db.musteriler.getAll(),
      ])
      const grouped = { gelen: [], devam: [], biten: [] }
      tm.forEach(i => { if (grouped[i.durum]) grouped[i.durum].push(i) })
      setIsler(grouped)
      setStats(st)
      setMusteriler(ms)
    } catch (err) {
      console.error('[DB] loadData error:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (activeTab === 'pano') loadData()
  }, [activeTab, loadData])

  const handleCreate = async (data) => {
    await window.db.isler.create(data)
    loadData()
  }

  const handleDurumDegistir = async (id, yeniDurum) => {
    await window.db.isler.updateDurum(id, yeniDurum)
    loadData()
  }

  const handleSil = async (id) => {
    await window.db.isler.delete(id)
    loadData()
  }

  const handleDrop = async (e, yeniDurum) => {
    e.preventDefault()
    setDragOverColumn(null)
    const cardIdStr = e.dataTransfer.getData('text/plain')
    if (!cardIdStr) return
    const cardId = parseInt(cardIdStr, 10)
    if (isNaN(cardId)) return
    await handleDurumDegistir(cardId, yeniDurum)
  }

  const filterTasks = (list) => {
    return list.filter(item => {
      // 1. Search Query filter
      const matchesSearch = searchQuery
        ? item.baslik.toLowerCase().includes(searchQuery.toLowerCase()) || 
          (item.aciklama && item.aciklama.toLowerCase().includes(searchQuery.toLowerCase()))
        : true

      // 2. Priority filter
      const matchesPriority = selectedPriority && selectedPriority !== 'all'
        ? item.oncelik === selectedPriority
        : true

      // 3. Developer filter
      const matchesDeveloper = selectedDeveloper && selectedDeveloper !== 'all'
        ? (selectedDeveloper === 'none' ? !item.gelistirici : item.gelistirici === selectedDeveloper)
        : true

      return matchesSearch && matchesPriority && matchesDeveloper
    })
  }

  if (activeTab === 'pano') {
    if (loading) return (
      <div className="flex items-center justify-center h-64">
        <Loader2 size={32} className="text-emerald-500 animate-spin" />
      </div>
    )

    return (
      <div className="flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-5 shrink-0">
          <div>
            <p className="text-slate-500 text-[10px] font-mono uppercase tracking-widest mb-1 mt-4">Kontrol Paneli</p>
            <h1 className="text-2xl font-black text-white tracking-tight">Genel Pano</h1>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white text-sm font-bold rounded-xl shadow-[0_0_15px_rgba(16,185,129,0.35)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] transition-all"
          >
            <Plus size={16} />
            Yeni İş
          </button>
        </div>



        {/* Kanban Board - 3 Columns */}
        <div className="grid grid-cols-3 gap-3 h-[580px] shrink-0">
          {durumSirasi.map(durum => {
            const cfg = DURUM_CONFIG[durum]
            const liste = isler[durum] || []
            const isDragOver = dragOverColumn === durum
            return (
              <div
                key={durum}
                onDragOver={(e) => e.preventDefault()}
                onDragEnter={() => setDragOverColumn(durum)}
                onDragLeave={() => setDragOverColumn(null)}
                onDrop={(e) => handleDrop(e, durum)}
                className={`kanban-column flex flex-col rounded-2xl border-t-2 ${cfg.accent} ${
                  isDragOver ? 'bg-slate-800/40 border border-slate-700/50 shadow-[0_0_25px_rgba(255,255,255,0.02)]' : 'bg-slate-900/30 border border-transparent'
                } backdrop-blur-sm overflow-hidden transition-all duration-300`}
              >
                {/* Column Header */}
                <div className={`kanban-column-header px-4 py-3 bg-gradient-to-r ${cfg.header} to-transparent border-b border-slate-800/60 shrink-0 flex items-center justify-between`}>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${cfg.dot}`}></div>
                    <h2 className="kanban-column-title text-white font-bold text-sm tracking-tight">{cfg.label}</h2>
                  </div>
                  <span className="text-xs font-mono text-slate-500 bg-slate-800/60 px-2 py-0.5 rounded-full">{liste.length}</span>
                </div>

                {/* Cards */}
                <div className="flex-1 overflow-y-auto p-3 space-y-2.5 custom-scrollbar">
                  {liste.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-32 text-center">
                      <FileText size={24} className="text-slate-700 mb-2" />
                      <p className="text-slate-700 text-xs">Henüz iş yok</p>
                    </div>
                  ) : (
                    liste.map(is => (
                      <IsKarti
                        key={is.id}
                        is={is}
                        durumlar={durumSirasi}
                        onDurumDegistir={handleDurumDegistir}
                        onSil={handleSil}
                      />
                    ))
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-2 gap-4 mt-6 shrink-0 mb-4">
          {/* Chart 1: İş Durum Analizi */}
          <div className="bg-slate-900/40 backdrop-blur-sm border border-white/5 rounded-2xl p-5 relative overflow-hidden kanban-column flex flex-col justify-between h-[210px]">
            <div>
              <h3 className="text-white font-bold text-sm tracking-tight mb-1">İş Durum Analizi</h3>
              <p className="text-slate-500 text-[10px]">Toplam işlerin durumlarına göre yüzdesel dağılımı</p>
            </div>
            
            {/* Progress Bars */}
            <div className="space-y-3.5 my-2">
              {[
                { label: 'Gelen İşler', count: isler.gelen.length, color: 'from-blue-500 to-cyan-500', bg: 'bg-blue-500/10', text: 'text-blue-400' },
                { label: 'Devam Edenler', count: isler.devam.length, color: 'from-amber-500 to-orange-500', bg: 'bg-amber-500/10', text: 'text-amber-400' },
                { label: 'Biten İşler', count: isler.biten.length, color: 'from-emerald-500 to-teal-500', bg: 'bg-emerald-500/10', text: 'text-emerald-400' }
              ].map((item, idx) => {
                const total = isler.gelen.length + isler.devam.length + isler.biten.length
                const percentage = total > 0 ? Math.round((item.count / total) * 100) : 0
                return (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-slate-400">{item.label}</span>
                      <span className={`font-mono font-bold ${item.text}`}>{item.count} İş ({percentage}%)</span>
                    </div>
                    <div className={`w-full h-2 rounded-full ${item.bg} overflow-hidden`}>
                      <div 
                        className={`h-full rounded-full bg-gradient-to-r ${item.color} transition-all duration-1000`} 
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Chart 2: Haftalık Aktivite */}
          <div className="bg-slate-900/40 backdrop-blur-sm border border-white/5 rounded-2xl p-5 relative overflow-hidden kanban-column flex flex-col justify-between h-[210px]">
            <div>
              <h3 className="text-white font-bold text-sm tracking-tight mb-1">Haftalık Aktivite & Performans</h3>
              <p className="text-slate-500 text-[10px]">Günlük tamamlanan iş trendi ve sistem yoğunluğu</p>
            </div>

            {/* SVG Area Chart */}
            <div className="relative h-20 w-full mt-2">
              <svg className="w-full h-full text-slate-300/10 dark:text-white/5" viewBox="0 0 500 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="area-gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                
                {/* Grid Lines */}
                <line x1="0" y1="20" x2="500" y2="20" stroke="currentColor" strokeWidth="1" />
                <line x1="0" y1="50" x2="500" y2="50" stroke="currentColor" strokeWidth="1" />
                <line x1="0" y1="80" x2="500" y2="80" stroke="currentColor" strokeWidth="1" />

                {/* Gradient Path */}
                <path 
                  d="M 0 100 C 50 90, 80 40, 150 60 C 220 80, 280 20, 350 30 C 420 40, 450 10, 500 15 L 500 100 Z" 
                  fill="url(#area-gradient)" 
                />

                {/* Stroke Line */}
                <path 
                  d="M 0 100 C 50 90, 80 40, 150 60 C 220 80, 280 20, 350 30 C 420 40, 450 10, 500 15" 
                  fill="none" 
                  stroke="#10b981" 
                  strokeWidth="2.5" 
                  strokeLinecap="round"
                  className="drop-shadow-[0_2px_8px_rgba(16,185,129,0.4)]"
                />

                {/* Vertices/Dots */}
                <circle cx="150" cy="60" r="4" className="fill-emerald-400 stroke-slate-900 stroke-2" />
                <circle cx="350" cy="30" r="4" className="fill-emerald-400 stroke-slate-900 stroke-2" />
                <circle cx="500" cy="15" r="4" className="fill-emerald-400 stroke-slate-900 stroke-2" />
              </svg>
            </div>

            {/* Days Label Row */}
            <div className="flex justify-between items-center text-[9px] text-slate-500 font-mono px-1">
              <span>PZT</span>
              <span>SAL</span>
              <span>ÇAR</span>
              <span>PER</span>
              <span>CUM</span>
            </div>
          </div>
        </div>

        {showForm && (
          <IsFomu
            onKaydet={handleCreate}
            onKapat={() => setShowForm(false)}
            musteriler={musteriler}
          />
        )}
      </div>
    )
  }

  if (activeTab === 'gorev') {
    if (loading) return (
      <div className="flex items-center justify-center h-64">
        <Loader2 size={32} className="text-emerald-500 animate-spin" />
      </div>
    )

    return (
      <div className="flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-5 shrink-0">
          <div>
            <p className="text-slate-500 text-[10px] font-mono uppercase tracking-widest mb-1 mt-4">Proje Yönetimi</p>
            <h1 className="text-2xl font-black text-white tracking-tight font-sans not-italic">Görev Panosu</h1>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white text-sm font-bold rounded-xl shadow-[0_0_15px_rgba(16,185,129,0.35)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] transition-all"
          >
            <Plus size={16} />
            Yeni Görev
          </button>
        </div>

        {/* Filter and Search Bar */}
        <div className="bg-slate-900/40 backdrop-blur-sm border border-white/5 rounded-2xl p-4 flex flex-col md:flex-row gap-4 justify-between items-center shrink-0 mb-6 kanban-column">
          {/* Search */}
          <div className="relative w-full md:w-72 group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 group-focus-within:text-emerald-400 transition-colors">
              <Search size={14} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Görevlerde Ara..."
              className="w-full pl-9 pr-4 py-2 bg-slate-950/40 border border-white/5 rounded-xl outline-none focus:border-emerald-500/50 text-xs text-white placeholder-slate-600 transition-all font-medium font-sans not-italic"
            />
          </div>

          {/* Filters Selects */}
          <div className="flex flex-wrap gap-3 items-center w-full md:w-auto">
            <div className="flex items-center gap-2">
              <SlidersHorizontal size={12} className="text-slate-500" />
              <span className="text-[10px] text-slate-500 font-mono font-bold uppercase tracking-wider">Filtrele:</span>
            </div>
            
            {/* Priority filter */}
            <select
              value={selectedPriority}
              onChange={e => setSelectedPriority(e.target.value)}
              className="bg-slate-950/40 border border-white/5 rounded-xl px-3 py-2 text-white text-xs outline-none focus:border-emerald-500/50 font-sans not-italic"
            >
              <option value="all">Tüm Aciliyetler</option>
              <option value="acil">Acil</option>
              <option value="yuksek">Yüksek</option>
              <option value="normal">Orta</option>
              <option value="dusuk">Düşük</option>
            </select>

            {/* Developer filter */}
            <select
              value={selectedDeveloper}
              onChange={e => setSelectedDeveloper(e.target.value)}
              className="bg-slate-950/40 border border-white/5 rounded-xl px-3 py-2 text-white text-xs outline-none focus:border-emerald-500/50 font-sans not-italic"
            >
              <option value="all">Tüm Geliştiriciler</option>
              <option value="Eren Aksu">Eren Aksu (EA)</option>
              <option value="Oğuzhan Kaya">Oğuzhan Kaya (OK)</option>
              <option value="Selin Demir">Selin Demir (SD)</option>
              <option value="Mert Yılmaz">Mert Yılmaz (MY)</option>
              <option value="none">Atanmamış</option>
            </select>
          </div>
        </div>

        {/* Kanban Board - 3 Columns */}
        <div className="grid grid-cols-3 gap-3 h-[580px] shrink-0">
          {durumSirasi.map(durum => {
            const cfg = DURUM_CONFIG[durum]
            const rawListe = isler[durum] || []
            const liste = filterTasks(rawListe)
            const isDragOver = dragOverColumn === durum

            return (
              <div
                key={durum}
                onDragOver={(e) => e.preventDefault()}
                onDragEnter={() => setDragOverColumn(durum)}
                onDragLeave={() => setDragOverColumn(null)}
                onDrop={(e) => handleDrop(e, durum)}
                className={`flex flex-col rounded-2xl border-t-2 ${cfg.accent} ${
                  isDragOver ? 'bg-white/[0.02] border border-white/10 shadow-[0_0_25px_rgba(255,255,255,0.02)]' : 'bg-slate-900/30 border border-transparent'
                } backdrop-blur-sm overflow-hidden transition-all duration-300`}
              >
                {/* Column Header */}
                <div className={`kanban-column-header px-4 py-3 bg-gradient-to-r ${cfg.header} to-transparent border-b border-slate-800/60 shrink-0 flex items-center justify-between`}>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${cfg.dot}`}></div>
                    <h2 className="kanban-column-title text-white font-bold text-sm tracking-tight">{cfg.label}</h2>
                  </div>
                  <span className="text-xs font-mono text-slate-500 bg-slate-800/60 px-2 py-0.5 rounded-full">{liste.length}</span>
                </div>

                {/* Cards */}
                <div className="flex-1 overflow-y-auto p-3 space-y-2.5 custom-scrollbar">
                  {liste.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-32 text-center">
                      <FileText size={24} className="text-slate-700 mb-2" />
                      <p className="text-slate-700 text-xs">Uyuşan iş yok</p>
                    </div>
                  ) : (
                    liste.map(is => (
                      <GorevKarti
                        key={is.id}
                        is={is}
                        durumlar={durumSirasi}
                        onDurumDegistir={handleDurumDegistir}
                        onSil={handleSil}
                        draggingCardId={draggingCardId}
                        setDraggingCardId={setDraggingCardId}
                        onClick={() => setSeciliGorev(is)}
                      />
                    ))
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Form Modal */}
        {showForm && (
          <IsFomu
            onKaydet={handleCreate}
            onKapat={() => setShowForm(false)}
            musteriler={musteriler}
          />
        )}

        {/* Right Detail Drawer */}
        <GorevDetayDrawer
          gorev={seciliGorev}
          onKapat={() => setSeciliGorev(null)}
          onUpdate={setSeciliGorev}
          loadData={loadData}
        />
      </div>
    )
  }

  if (activeTab === 'sistem-ayarlari') {
    return (
      <div className="h-full flex flex-col pt-4">
        {/* Header */}
        <div className="mb-8 shrink-0">
          <p className="text-slate-500 text-[10px] font-mono uppercase tracking-widest mb-1 mt-4">Yönetim</p>
          <h1 className="text-2xl font-black text-white tracking-tight">Sistem Ayarları</h1>
        </div>

        {/* Settings Grid */}
        <div className="flex-1 max-w-4xl space-y-6">
          {/* Theme Section */}
          <div className="bg-slate-900/40 backdrop-blur-sm border border-white/5 rounded-2xl p-6 relative overflow-hidden kanban-column">
            <h2 className="text-white font-bold text-base mb-4 tracking-tight">Tema Ayarları</h2>
            <p className="text-slate-400 text-xs mb-6">Uygulamanın genel renk şemasını seçin. Seçiminiz anında uygulanacaktır.</p>
            
            <div className="grid grid-cols-2 gap-4">
              {/* Dark Theme Card */}
              <div 
                onClick={() => handleThemeChange('dark')}
                className={`group cursor-pointer rounded-xl p-5 border transition-all duration-300 flex flex-col justify-between h-32 relative overflow-hidden ${
                  currentTheme === 'dark' 
                    ? 'border-emerald-500 bg-emerald-500/[0.03] shadow-[0_0_15px_rgba(16,185,129,0.15)]' 
                    : 'border-white/5 bg-slate-950/20 hover:border-white/10 hover:bg-slate-950/40'
                }`}
              >
                <div>
                  <h3 className="text-white font-bold text-sm mb-1">Koyu Tema (Karanlık)</h3>
                  <p className="text-slate-500 text-[11px]">Göz yormayan, premium derin siyah ve zümrüt tonları.</p>
                </div>
                <div className="flex justify-end">
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    currentTheme === 'dark' ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-700'
                  }`}>
                    {currentTheme === 'dark' && <div className="w-1.5 h-1.5 rounded-full bg-white"></div>}
                  </div>
                </div>
              </div>

              {/* Light Theme Card */}
              <div 
                onClick={() => handleThemeChange('light')}
                className={`group cursor-pointer rounded-xl p-5 border transition-all duration-300 flex flex-col justify-between h-32 relative overflow-hidden ${
                  currentTheme === 'light' 
                    ? 'border-emerald-600 bg-emerald-500/[0.05] shadow-[0_0_15px_rgba(16,185,129,0.1)]' 
                    : 'border-white/5 bg-slate-950/20 hover:border-white/10 hover:bg-slate-950/40'
                }`}
              >
                <div>
                  <h3 className="text-white font-bold text-sm mb-1 kanban-card-title">Açık Tema (Aydınlık)</h3>
                  <p className="text-slate-500 text-[11px]">Ferah, net ve temiz bir çalışma ortamı sunan açık renk düzeni.</p>
                </div>
                <div className="flex justify-end">
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    currentTheme === 'light' ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-700'
                  }`}>
                    {currentTheme === 'light' && <div className="w-1.5 h-1.5 rounded-full bg-white"></div>}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* System Info Section */}
          <div className="bg-slate-900/40 backdrop-blur-sm border border-white/5 rounded-2xl p-6 relative overflow-hidden kanban-column">
            <h2 className="text-white font-bold text-base mb-4 tracking-tight">Sistem Bilgileri</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-white/5 kanban-card-divider">
                <span className="text-xs text-slate-400">Veritabanı Motoru</span>
                <span className="text-xs text-white font-mono font-bold">SQLite 3 (better-sqlite3)</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/5 kanban-card-divider">
                <span className="text-xs text-slate-400">Uygulama Sürümü</span>
                <span className="text-xs text-white font-mono font-bold">1.0.0 (Geliştirme Aşaması)</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/5 kanban-card-divider">
                <span className="text-xs text-slate-400">Geliştirici Araçları</span>
                <span className="text-xs text-emerald-400 font-mono font-bold text-white">AÇIK (DevTools)</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs text-slate-400">Sistem Durumu</span>
                <span className="text-xs text-emerald-400 font-mono font-bold text-white">Tüm Servisler Aktif</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Default empty state for other tabs
  return (
    <div className="flex flex-col items-center justify-center text-center mt-16 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="relative z-10 mb-5 p-5 rounded-3xl bg-slate-800/20 border border-slate-700/50 inline-flex">
        <FileText size={40} className="text-emerald-400 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]" strokeWidth={1.5} />
      </div>
      <p className="text-slate-500 text-[10px] font-mono uppercase tracking-widest mb-2">Modül</p>
      <h1 className="text-2xl font-black text-white mb-3 tracking-tight">
        {(activeTab || '').replace(/-/g, ' ').toUpperCase() || 'HAZIRLANYOR'}
      </h1>
      <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
        Bu modül yapım aşamasındadır. Altyapı entegrasyonu kısa süre içinde tamamlanacaktır.
      </p>
      <div className="mt-8 w-full max-w-md bg-slate-900/40 border border-slate-800/60 rounded-2xl p-5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent"></div>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3 h-3 rounded-full bg-red-500/40"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/40"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-500/40"></div>
        </div>
        <div className="space-y-3">
          <div className="h-3 bg-slate-800/70 rounded w-3/4 animate-pulse"></div>
          <div className="h-3 bg-slate-800/70 rounded w-1/2 animate-pulse"></div>
          <div className="h-3 bg-slate-800/70 rounded w-5/6 animate-pulse"></div>
        </div>
      </div>
    </div>
  )
}
