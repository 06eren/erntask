import React from 'react'
import Sidebar from './Sidebar'

export default function Layout({ children, activeTab, setActiveTab }) {
  return (
    <div className="layout-wrapper flex h-screen w-full font-sans not-italic bg-[#050810] overflow-hidden text-slate-300 relative select-none">
      
      {/* Mesh Gradient / Radial Blur Background */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none z-0 mix-blend-screen"></div>
      <div className="absolute bottom-[-200px] left-[20%] w-[500px] h-[500px] bg-indigo-500/5 blur-[150px] rounded-full pointer-events-none z-0 mix-blend-screen"></div>

      {/* Sidebar Component */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full relative z-10">
        {/* Title Bar (Drag Region) */}
        <div className="h-8 drag w-full shrink-0 flex justify-end items-center px-3 z-50">
          <div className="flex space-x-2 no-drag">
            <button 
              onClick={() => window.ipc?.send('message', 'minimize-app')}
              className="w-3 h-3 rounded-full bg-slate-600 hover:bg-slate-400 transition-colors"
            />
            <button 
              onClick={() => window.ipc?.send('message', 'maximize-app')}
              className="w-3 h-3 rounded-full bg-slate-600 hover:bg-slate-400 transition-colors"
            />
            <button 
              onClick={() => window.ipc?.send('message', 'close-app')}
              className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 transition-colors"
            />
          </div>
        </div>

        {/* Dynamic Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar px-3 py-3">
          <div className="min-h-full">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
