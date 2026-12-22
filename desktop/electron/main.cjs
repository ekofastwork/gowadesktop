const { app, BrowserWindow, shell } = require("electron");
const { spawn } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

let backend = null;
let backendLog = null;

function startBackend() {
  const executable = app.isPackaged
    ? path.join(process.resourcesPath, "backend", "gowa.exe")
    : path.join(__dirname, "..", "build", "gowa.exe");

  if (!fs.existsSync(executable)) {
    throw new Error("Backend GOWA tidak ditemukan. Jalankan npm run build:backend.");
  }

  const dataDir = app.getPath("userData");
  fs.mkdirSync(dataDir, { recursive: true });
  const logDir = path.join(dataDir, "logs");
  fs.mkdirSync(logDir, { recursive: true });
  backendLog = fs.createWriteStream(path.join(logDir, "backend.log"), { flags: "a" });

  backend = spawn(executable, ["rest"], {
    cwd: dataDir,
    env: {
      ...process.env,
      APP_HOST: "127.0.0.1",
      APP_PORT: "3000"
    },
    windowsHide: true,
    stdio: ["ignore", "pipe", "pipe"]
  });

  backend.stdout.pipe(backendLog);
  backend.stderr.pipe(backendLog);
  backend.on("error", error => {
    backendLog?.write(`\n[Electron] Backend error: ${error.message}\n`);
  });
  backend.on("exit", (code, signal) => {
    backendLog?.write(`\n[Electron] Backend berhenti. code=${code}, signal=${signal}\n`);
    backend = null;
  });
}

function stopBackend() {
  if (backend && !backend.killed) {
    backend.kill();
    backend = null;
  }
  backendLog?.end();
  backendLog = null;
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 850,
    minWidth: 960,
    minHeight: 650,
    backgroundColor: "#0b1120",
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  if (!app.isPackaged) {
    win.loadURL("http://127.0.0.1:5173");
  } else {
    win.loadFile(path.join(__dirname, "..", "dist", "index.html"));
  }

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https:")) shell.openExternal(url);
    return { action: "deny" };
  });
}

app.whenReady().then(() => {
  try {
    startBackend();
  } catch (error) {
    console.error(error);
  }
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("before-quit", stopBackend);
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});