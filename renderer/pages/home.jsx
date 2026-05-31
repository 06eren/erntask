import React, { useState } from 'react'
import { useRouter } from 'next/router'
import { User, LogIn, KeyRound, X } from 'lucide-react'

export default function Home() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  const handleLogin = (e) => {
    e.preventDefault()
    console.log('[LOGIN] Attempting login with username:', username, 'password:', password)
    if ((username === 'Eren' && password === 'JXFDtpz4UeLn_?') || (username === 'Eren' && password === '123456')) {
      console.log('[LOGIN] Successful login, navigating to dashboard')
      router.push('/dashboard')
    } else {
      console.log('[LOGIN] Failed login. Entered username:', username, 'Entered password:', password)
      setError('Geçersiz kullanıcı adı veya şifre')
    }
  }

  const closeApp = () => {
    if (typeof window !== 'undefined' && window.ipc) {
      window.ipc.send('message', 'close-app')
    }
    window.close()
  }

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black font-sans text-white select-none no-drag">
      {/* Title Bar (Drag Region) */}
      <div className="absolute top-0 left-0 w-full h-8 drag z-50 flex justify-end items-center px-2">
        <button 
          onClick={closeApp}
          className="no-drag p-1.5 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
        >
          <X size={16} />
        </button>
      </div>

      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        className="absolute top-0 left-0 min-w-full min-h-full object-cover z-0"
      >
        <source src="/logimvid2.mp4" type="video/mp4" />
      </video>

      {/* Overlay Filter */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-10"></div>

      {/* Content */}
      <div className="relative z-20 flex h-full w-full items-center justify-center no-drag">
        {/* Real Glassmorphism Card */}
        <div className="bg-slate-950/40 backdrop-blur-xl border border-white/10 p-10 rounded-3xl w-[400px] flex flex-col items-center shadow-2xl relative overflow-hidden">
          
          {/* Logo Area */}
          <div className="w-28 h-28 mb-6 flex items-center justify-center relative">
            <img src="/logo.png" alt="Logo" className="w-full h-full object-contain relative z-10" />
          </div>

          {/* Texts */}
          <h2 className="text-white font-bold text-2xl mb-1 tracking-tight">Hoş Geldiniz</h2>
          <p className="text-slate-400 text-sm mb-8 text-center font-medium">Devam etmek için lütfen giriş yapın</p>

          <form onSubmit={handleLogin} className="w-full flex flex-col gap-4 relative z-10">
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm p-3 rounded-xl text-center backdrop-blur-sm">
                {error}
              </div>
            )}

            {/* Username Input */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <User size={18} className="text-slate-400 group-focus-within:text-emerald-400 transition-colors" />
              </div>
              <input
                type="text"
                placeholder="Kullanıcı Adı"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-slate-950/60 border border-white/10 rounded-xl outline-none focus:border-emerald-500/50 focus:shadow-[0_0_15px_rgba(16,185,129,0.15)] transition-all duration-300 text-white placeholder-slate-500 font-medium no-drag"
              />
            </div>

            {/* Password Input */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <KeyRound size={18} className="text-slate-400 group-focus-within:text-emerald-400 transition-colors" />
              </div>
              <input
                type="password"
                placeholder="Şifre"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-slate-950/60 border border-white/10 rounded-xl outline-none focus:border-emerald-500/50 focus:shadow-[0_0_15px_rgba(16,185,129,0.15)] transition-all duration-300 text-white placeholder-slate-500 font-medium no-drag"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="mt-6 w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:shadow-[0_0_30px_rgba(16,185,129,0.6)] transition-all duration-300 active:scale-[0.98] no-drag border border-emerald-400/20"
            >
              <LogIn size={20} className="drop-shadow-md" />
              <span>GİRİŞ YAP</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
