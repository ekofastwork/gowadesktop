const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const desktopDir = path.resolve(__dirname, "..");
const goModuleDir = path.resolve(desktopDir, "..", "src");
const outputDir = path.join(desktopDir, "build");
const outputFile = path.join(outputDir, "gowa.exe");

if (!fs.existsSync(path.join(goModuleDir, "go.mod"))) {
  console.error("go.mod tidak ditemukan di folder src repository.");
  process.exit(1);
}

fs.mkdirSync(outputDir, { recursive: true });

const result = spawnSync("go", ["build", "-trimpath", "-o", outputFile, "."], {
  cwd: goModuleDir,
  stdio: "inherit",
  shell: process.platform === "win32"
});

if (result.error) {
  console.error("Gagal menjalankan Go compiler:", result.error.message);
  process.exit(1);
}
if (result.status !== 0) process.exit(result.status || 1);

console.log("Backend GOWA berhasil dibuat:", outputFile);