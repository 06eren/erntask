import path from 'path'
import { fileURLToPath } from 'url'
import { app, ipcMain, shell } from 'electron'
import serve from 'electron-serve'
import { createWindow } from './helpers/create-window.js'
import { createRequire } from 'module'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const require = createRequire(import.meta.url)
const Database = require('better-sqlite3')

const isProd = process.env.NODE_ENV === 'production'

if (isProd) {
  serve({ directory: 'app' })
} else {
  app.setPath('userData', `${app.getPath('userData')} (development)`)
}

// --- DATABASE SETUP ---
let db

function initDatabase() {
  const dbPath = path.join(app.getPath('userData'), 'erndb.sqlite')
  db = new Database(dbPath)

  // Create tables
  db.exec(`
    CREATE TABLE IF NOT EXISTS isler (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      baslik TEXT NOT NULL,
      aciklama TEXT,
      musteri TEXT,
      oncelik TEXT DEFAULT 'normal',
      durum TEXT DEFAULT 'gelen',
      baslangic_tarihi TEXT,
      bitis_tarihi TEXT,
      created_at TEXT DEFAULT (datetime('now','localtime')),
      updated_at TEXT DEFAULT (datetime('now','localtime'))
    );

    CREATE TABLE IF NOT EXISTS musteriler (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ad TEXT NOT NULL,
      email TEXT,
      telefon TEXT,
      sirket TEXT,
      notlar TEXT,
      created_at TEXT DEFAULT (datetime('now','localtime'))
    );

    CREATE TABLE IF NOT EXISTS notlar (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      baslik TEXT,
      icerik TEXT,
      renk TEXT DEFAULT '#1e293b',
      created_at TEXT DEFAULT (datetime('now','localtime')),
      updated_at TEXT DEFAULT (datetime('now','localtime'))
    );
  `)

  // Safely check and add developer, category and checklist columns
  try { db.exec("ALTER TABLE isler ADD COLUMN gelistirici TEXT DEFAULT ''") } catch(e){}
  try { db.exec("ALTER TABLE isler ADD COLUMN kategori TEXT DEFAULT ''") } catch(e){}
  try { db.exec("ALTER TABLE isler ADD COLUMN checklist TEXT DEFAULT '[]'") } catch(e){}

  console.log('[DB] Database initialized at:', dbPath)
}

// --- IPC HANDLERS ---
function setupIpcHandlers() {
  // === IŞLER (JOBS) ===
  ipcMain.handle('db:isler:getAll', () => {
    return db.prepare('SELECT * FROM isler ORDER BY created_at DESC').all()
  })

  ipcMain.handle('db:isler:getByDurum', (_, durum) => {
    return db.prepare('SELECT * FROM isler WHERE durum = ? ORDER BY created_at DESC').all(durum)
  })

  ipcMain.handle('db:isler:create', (_, data) => {
    const stmt = db.prepare(`
      INSERT INTO isler (baslik, aciklama, musteri, oncelik, durum, baslangic_tarihi, bitis_tarihi, gelistirici, kategori, checklist)
      VALUES (@baslik, @aciklama, @musteri, @oncelik, @durum, @baslangic_tarihi, @bitis_tarihi, @gelistirici, @kategori, @checklist)
    `)
    const finalData = {
      gelistirici: '',
      kategori: '',
      checklist: '[]',
      ...data
    }
    const result = stmt.run(finalData)
    return db.prepare('SELECT * FROM isler WHERE id = ?').get(result.lastInsertRowid)
  })

  ipcMain.handle('db:isler:update', (_, { id, ...data }) => {
    const fields = Object.keys(data).map(k => `${k} = @${k}`).join(', ')
    const stmt = db.prepare(`UPDATE isler SET ${fields}, updated_at = datetime('now','localtime') WHERE id = @id`)
    stmt.run({ id, ...data })
    return db.prepare('SELECT * FROM isler WHERE id = ?').get(id)
  })

  ipcMain.handle('db:isler:updateDurum', (_, { id, durum }) => {
    db.prepare(`UPDATE isler SET durum = ?, updated_at = datetime('now','localtime') WHERE id = ?`).run(durum, id)
    return { success: true }
  })

  ipcMain.handle('db:isler:delete', (_, id) => {
    db.prepare('DELETE FROM isler WHERE id = ?').run(id)
    return { success: true }
  })

  ipcMain.handle('db:isler:stats', () => {
    const gelen = db.prepare("SELECT COUNT(*) as count FROM isler WHERE durum = 'gelen'").get()
    const devam = db.prepare("SELECT COUNT(*) as count FROM isler WHERE durum = 'devam'").get()
    const biten = db.prepare("SELECT COUNT(*) as count FROM isler WHERE durum = 'biten'").get()
    return { gelen: gelen.count, devam: devam.count, biten: biten.count }
  })

  // === MÜŞTERİLER ===
  ipcMain.handle('db:musteriler:getAll', () => {
    return db.prepare('SELECT * FROM musteriler ORDER BY ad ASC').all()
  })

  ipcMain.handle('db:musteriler:create', (_, data) => {
    const stmt = db.prepare(`
      INSERT INTO musteriler (ad, email, telefon, sirket, notlar)
      VALUES (@ad, @email, @telefon, @sirket, @notlar)
    `)
    const result = stmt.run(data)
    return db.prepare('SELECT * FROM musteriler WHERE id = ?').get(result.lastInsertRowid)
  })

  ipcMain.handle('db:musteriler:delete', (_, id) => {
    db.prepare('DELETE FROM musteriler WHERE id = ?').run(id)
    return { success: true }
  })

  // === NOTLAR ===
  ipcMain.handle('db:notlar:getAll', () => {
    return db.prepare('SELECT * FROM notlar ORDER BY updated_at DESC').all()
  })

  ipcMain.handle('db:notlar:create', (_, data) => {
    const stmt = db.prepare(`INSERT INTO notlar (baslik, icerik, renk) VALUES (@baslik, @icerik, @renk)`)
    const result = stmt.run(data)
    return db.prepare('SELECT * FROM notlar WHERE id = ?').get(result.lastInsertRowid)
  })

  ipcMain.handle('db:notlar:update', (_, { id, ...data }) => {
    const stmt = db.prepare(`UPDATE notlar SET baslik=@baslik, icerik=@icerik, renk=@renk, updated_at=datetime('now','localtime') WHERE id=@id`)
    stmt.run({ id, ...data })
    return db.prepare('SELECT * FROM notlar WHERE id = ?').get(id)
  })

  ipcMain.handle('db:notlar:delete', (_, id) => {
    db.prepare('DELETE FROM notlar WHERE id = ?').run(id)
    return { success: true }
  })

  // === SHELL ===
  ipcMain.on('open-external', (_, url) => {
    shell.openExternal(url)
  })

  // === WINDOW CONTROLS ===
  ipcMain.on('message', async (event, arg) => {
    if (arg === 'minimize-app') {
      const win = require('electron').BrowserWindow.getFocusedWindow()
      if (win) win.minimize()
    } else if (arg === 'maximize-app') {
      const win = require('electron').BrowserWindow.getFocusedWindow()
      if (win) win.isMaximized() ? win.unmaximize() : win.maximize()
    } else if (arg === 'close-app') {
      app.quit()
    }
  })

  // === RENDERER LOGS ===
  ipcMain.on('renderer-log', (_, { level, args }) => {
    console.log(`[RENDERER ${level.toUpperCase()}]`, ...args)
  })
}

;(async () => {
  await app.whenReady()
  initDatabase()
  setupIpcHandlers()

  const mainWindow = createWindow('main', {
    width: 1280,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    frame: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  })

  if (isProd) {
    await mainWindow.loadURL('app://./home')
  } else {
    const port = process.argv[2]
    await mainWindow.loadURL(`http://localhost:${port}/home`)
    mainWindow.webContents.openDevTools()
  }
})()

app.on('window-all-closed', () => {
  app.quit()
})
