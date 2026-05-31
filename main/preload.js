const { contextBridge, ipcRenderer } = require('electron')

// Forward console logs to main process for easier debugging
const originalLog = console.log
const originalError = console.error
const originalWarn = console.warn

console.log = (...args) => {
  ipcRenderer.send('renderer-log', { level: 'log', args: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)) })
  originalLog.apply(console, args)
}
console.error = (...args) => {
  ipcRenderer.send('renderer-log', { level: 'error', args: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)) })
  originalError.apply(console, args)
}
console.warn = (...args) => {
  ipcRenderer.send('renderer-log', { level: 'warn', args: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)) })
  originalWarn.apply(console, args)
}

console.log('[PRELOAD] main/preload.js loaded — window.db will be exposed')

contextBridge.exposeInMainWorld('ipc', {
  send: (channel, data) => ipcRenderer.send(channel, data),
  on: (channel, func) => {
    ipcRenderer.on(channel, (event, ...args) => func(...args))
    return () => ipcRenderer.removeAllListeners(channel)
  },
  invoke: (channel, data) => ipcRenderer.invoke(channel, data),
})

// Database API
contextBridge.exposeInMainWorld('db', {
  // İşler
  isler: {
    getAll: () => ipcRenderer.invoke('db:isler:getAll'),
    getByDurum: (durum) => ipcRenderer.invoke('db:isler:getByDurum', durum),
    create: (data) => ipcRenderer.invoke('db:isler:create', data),
    update: (data) => ipcRenderer.invoke('db:isler:update', data),
    updateDurum: (id, durum) => ipcRenderer.invoke('db:isler:updateDurum', { id, durum }),
    delete: (id) => ipcRenderer.invoke('db:isler:delete', id),
    stats: () => ipcRenderer.invoke('db:isler:stats'),
  },
  // Müşteriler
  musteriler: {
    getAll: () => ipcRenderer.invoke('db:musteriler:getAll'),
    create: (data) => ipcRenderer.invoke('db:musteriler:create', data),
    delete: (id) => ipcRenderer.invoke('db:musteriler:delete', id),
  },
  // Notlar
  notlar: {
    getAll: () => ipcRenderer.invoke('db:notlar:getAll'),
    create: (data) => ipcRenderer.invoke('db:notlar:create', data),
    update: (data) => ipcRenderer.invoke('db:notlar:update', data),
    delete: (id) => ipcRenderer.invoke('db:notlar:delete', id),
  },
})
