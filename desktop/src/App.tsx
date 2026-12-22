import { useState } from "react";

export default function App() {
  const [serverUrl, setServerUrl] = useState("http://127.0.0.1:3000");
  const [status, setStatus] = useState("Belum terhubung");

  async function checkServer() {
    setStatus("Memeriksa server...");
    try {
      const response = await fetch(serverUrl, { method: "GET" });
      setStatus(response.ok ? "Server dapat dijangkau" : `Server merespons: ${response.status}`);
    } catch {
      setStatus("Server belum berjalan atau alamat tidak dapat dijangkau");
    }
  }

  return (
    <main className="shell">
      <header className="topbar">
        <div className="brand-mark">G</div>
        <div><strong>GOWA Desktop</strong><span>WhatsApp Multi Device</span></div>
        <div className="window-label">WINDOWS APP</div>
      </header>
      <section className="welcome">
        <div className="eyebrow">DESKTOP CONTROL CENTER</div>
        <h1>Selamat datang di <em>GOWA</em></h1>
        <p>Kelola koneksi GOWA melalui aplikasi desktop.</p>
        <div className="panel">
          <label htmlFor="server">Alamat server GOWA</label>
          <div className="input-row">
            <input id="server" value={serverUrl} onChange={e => setServerUrl(e.target.value)} />
            <button onClick={checkServer}>Periksa koneksi</button>
          </div>
          <div className="status"><span className="status-dot" />{status}</div>
        </div>
        <p className="hint">Server Go belum dijalankan otomatis. Integrasi proses backend akan ditambahkan pada tahap berikutnya.</p>
      </section>
      <footer>GOWA Desktop · Aplikasi tidak resmi berbasis Electron</footer>
    </main>
  );
}