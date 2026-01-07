import { globalShortcut } from "electron";

export function isDev(): boolean { 
    return process.env.NODE_ENV === 'development';
}

export function reloadApp(app:Electron.App ,shortCut:string = "CommandOrControl+Alt+R"): void { 
    console.log('shortCut',shortCut);
    
    globalShortcut.register(shortCut, () => {
        app.relaunch()
        app.exit()
    })
}