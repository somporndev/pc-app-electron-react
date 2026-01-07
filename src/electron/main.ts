import path from "path"
import { app, BrowserWindow, globalShortcut } from "electron"
import { isDev, reloadApp } from "./utils.js"

const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    titleBarStyle: 'hidden'
  })
  if(isDev()) {
    win.loadURL('http://localhost:5001')
  } else {
    win.loadFile(path.join(app.getAppPath(), 'dist-react/index.html'))
  }
  win.webContents.openDevTools()
}

app.whenReady().then(() => {
  createWindow()
  reloadApp(app)

  
})