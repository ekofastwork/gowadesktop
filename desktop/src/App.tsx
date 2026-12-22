import { useEffect, useState } from "react";

const SERVER_URL = "http://127.0.0.1:3000";

export default function App() {
  const [ready, setReady] = useState(false);
  const [checking, setChecking] = useState(true);
  const [dashboard, setDashboard] = useState(false);

  useEffect(() => {
    let active = true;
    let timer: number | undefined;

    const check = async () => {
      try {
        const response = await fetch(`${SERVER_URL}/health`, { cache: "no-store" });
        if (active && response.ok) {
          setReady(true);
          setChecking(false);
          return;
        }
      } catch {
        // Backend may still be starting.
      }
      if (active) {
        setReady(false);
        setChecking(false);
        timer = window.setTimeout(check, 1500);
      }
    };

    check();
    return () => {
      active = false;
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  if (dashboard && ready) {
    return (
      <div className="dashboard-view">
        <div className="dashboard-bar">
          <strong>GOWA Desktop</strong>
          <button className="secondary-button" onClick={() => setDashboard(false)}>Kembali</button>
        </div>
        <iframe title="GOWA Dashboard" src={SERVER_URL} />
      </div>
    );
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
        <p>Backend GOWA akan berjalan otomatis saat aplikasi dibuka.</p>
        <div className="panel">
          <div className="server-row">
            <div>
              <label>Server lokal</label>
              <strong>http://127.0.0.1:3000</strong>
            </div>
            <span className={ready ? "connection-badge online" : "connection-badge"}>
              <i />{ready ? "Terhubung" : checking ? "Memulai..." : "Menunggu server"}
            </span>
          </div>
          <div className="status">{ready
            ? "Backend GOWA aktif dan siap digunakan."
            : "Sedang menunggu backend Go menyala. Proses pertama dapat membutuhkan waktu lebih lama."}
          </div>
          <button className="launch-button" disabled={!ready} onClick={() => setDashboard(true)}>
            Buka Dashboard GOWA
          </button>
        </div>
        <p className="hint">Data WhatsApp disimpan di folder data aplikasi Windows, bukan di folder instalasi.</p>
      </section>
      <footer>GOWA Desktop · Backend berjalan secara lokal di komputer ini</footer>
    </main>
  );
}