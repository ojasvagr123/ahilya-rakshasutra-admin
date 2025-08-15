import { useState } from "react";
import { login } from "../api";
export default function LoginPage({ onAuthed }:{ onAuthed:()=>void }) {
  const [phone, setPhone] = useState("+910000000000");
  const [password, setPassword] = useState("pass");
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  async function submit(e:React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr(null);
    try { await login(phone, password); onAuthed(); }
    catch (e:any) { setErr(e?.response?.data?.detail || "Login failed"); }
    finally { setBusy(false); }
  }
  return (
    <div className="h-full grid place-items-center bg-slate-950 text-slate-100">
      <form onSubmit={submit} className="w-[360px] bg-slate-900/60 border border-slate-800 rounded-xl p-6 shadow">
        <h2 className="text-xl font-semibold mb-4">Admin Login</h2>
        <div className="mb-3">
          <label className="block text-xs text-slate-400 mb-1">Phone</label>
          <input className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 outline-none focus:ring focus:ring-blue-600"
                 value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91..." />
        </div>
        <div className="mb-3">
          <label className="block text-xs text-slate-400 mb-1">Password</label>
          <input type="password" className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 outline-none focus:ring focus:ring-blue-600"
                 value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        {err && <div className="text-red-400 text-sm mb-2">{err}</div>}
        <button className="w-full bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white rounded-md py-2 disabled:opacity-50"
                disabled={busy}>{busy? "Signing in..." : "Sign in"}</button>
      </form>
    </div>
  );
}
