"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

type Njoftim = { id: number; kerkesa_id: number; udhetim_id: string; lloji: string; lexuar_me: string | null; nisja: string; destinacioni: string; ora: string };
export function NjoftimetLive({ kycur }: { kycur: boolean }) {
  const [items, setItems] = useState<Njoftim[]>([]);
  const [toast, setToast] = useState<Njoftim | null>(null);
  const [message, setMessage] = useState("");
  const seen = useRef<Set<number> | null>(null);
  const refresh = useCallback(async () => {
    if (!kycur) return;
    try {
      const r = await fetch("/api/njoftimet", { cache: "no-store" });
      const data = await r.json(); if (!r.ok) throw new Error(data.error);
      const next = data.notifications as Njoftim[];
      if (seen.current) {
        const fresh = next.find((n) => !seen.current!.has(n.id));
        if (fresh) setToast(fresh);
      }
      seen.current = new Set(next.map((n) => n.id)); setItems(next);
    } catch { setMessage("Njoftimet nuk u rifreskuan. Provo përsëri."); }
  }, [kycur]);
  useEffect(() => {
    if (!kycur) return;
    let live = true; let timer: ReturnType<typeof setTimeout>;
    const poll = async () => { await refresh(); if (live) timer = setTimeout(poll, 5000); };
    void poll(); return () => { live = false; clearTimeout(timer); };
  }, [kycur, refresh]);
  async function open(n: Njoftim) {
    if (!n.lexuar_me) {
      try {
        const r = await fetch("/api/njoftimet", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: n.id }) });
        const data = await r.json(); if (!r.ok) throw new Error(data.error);
        window.location.assign(`/udhetimi/${encodeURIComponent(String(data.udhetimId))}/kerkesa?kerkesa=${n.kerkesa_id}`); return;
      } catch (e) { setMessage(e instanceof Error ? e.message : "Leximi nuk u ruajt."); return; }
    }
    window.location.assign(`/udhetimi/${encodeURIComponent(n.udhetim_id)}/kerkesa?kerkesa=${n.kerkesa_id}`);
  }
  return <aside className="notifications" aria-label="Njoftimet">
    <h2>Njoftimet · 🔔 {items.filter((n) => !n.lexuar_me).length}</h2>
    {message && <p role="alert">{message}</p>}
    {toast && <div className="notification-toast" role="status"><span>{toast.lloji === "pranuar" ? "Shoferi e pranoi kërkesën" : "Përgjigje e re"}</span><button type="button" onClick={() => setToast(null)}>Mbyll</button></div>}
    {items.length ? items.map((n) => <article className="notification-row" key={n.id}>
      <p>{n.lloji === "pranuar" ? "Shoferi e pranoi kërkesën" : "Përgjigje për kërkesën"} · kërkesa #{n.kerkesa_id} {n.lexuar_me ? "· E lexuar" : "· E palexuar"}</p>
      <p>{n.nisja} → {n.destinacioni} · {n.ora}</p>
      <button type="button" className="action" onClick={() => void open(n)}>Hap kërkesën #{n.kerkesa_id}</button>
    </article>) : <p>{kycur ? "Ende pa njoftime." : <Link href="/panel">Hyr për të parë njoftimet.</Link>}</p>}
  </aside>;
}
