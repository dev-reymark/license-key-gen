const { app, BrowserWindow } = require("electron");
const path = require("path");
const { spawn } = require("child_process");

let phpServer;

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 700,
    webPreferences: {
      contextIsolation: true,
    },
  });

  win.loadURL("http://127.0.0.1:8002");
}

app.whenReady().then(() => {
  const phpPath = path.join(__dirname, "php-runtime", "php.exe");
  const phpRoot = path.join(__dirname, "php");

  phpServer = spawn(phpPath, ["-S", "127.0.0.1:8002", "-t", phpRoot], {
    windowsHide: true,
  });

  phpServer.stdout.on("data", (data) => console.log(`[PHP]: ${data}`));
  phpServer.stderr.on("data", (data) => console.error(`[PHP Error]: ${data}`));

  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (phpServer) phpServer.kill();
  if (process.platform !== "darwin") app.quit();
});
