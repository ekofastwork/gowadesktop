const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("gowaDesktop", {
  platform: process.platform,
  appVersion: process.env.npm_package_version || "1.0.0"
});