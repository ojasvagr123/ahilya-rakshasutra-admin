import { useEffect, useState } from "react";
import { getSummary, getHeatmap, getReports, logout } from "../api";
import Map from "../components/Map";
import SummaryBars from "../components/SummaryBars";
export default function Dashboard() {
  const [counts, setCounts] = useState({ sms:0, url:0, voip:0, honeypot:0 });
  const [points, setPoints] = useState<any[]>([]);
  const [rows, setRows] = useState<any[]>([]);
  const [filter, setFilter] = useState<"all"|"sms"|"url"|"voip">("all");
  async function load() {
    const s = await getSummary();
    setCounts(s.counts);
    setPoints(await getHeatmap());
    setRows(s.latest);
  }
  async function loadTable() { setRows(await getReports(filter, 200)); }
  useEffect(() => { load(); const t = setInterval(load, 5000); return () => clearInterval(t); }, []);
  useEffect(() => { loadTable(); }, [filter]);
  return (
    <div className="h-full grid grid-cols-[2fr_1fr] bg-slate-950 text-slate-100">
      <div className="h-full"><Map points={points} /></div>
      <div className="p-4 overflow-auto bg-slate-900/40 border-l border-slate-800">
        <div className="flex items-center gap-2 mb-3">
          <h2 className="text-lg font-semibold mr-auto">Admin Dashboard</h2>
          <select value={filter} onChange={e=>setFilter(e.target.value as any)}
                  className="bg-slate-900 border border-slate-700 rounded-md px-2 py-1 text-sm">
            <option value="all">All</option>
            <option value="voip">VOIP</option>
            <option value="sms">SMS</option>
            <option value="url">URL</option>
          </select>
          <button onClick={()=>{ logout(); location.reload(); }}
                  className="px-3 py-1.5 text-sm rounded-md border border-slate-700 bg-slate-900 text-slate-300">
            Logout
          </button>
        </div>
        <SummaryBars counts={counts} />
        <h3 className="font-medium mb-2">Recent Reports</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-slate-400">
              <tr className="border-b border-slate-800">
                <th className="text-left py-2">Type</th>
                <th className="text-left py-2">Area</th>
                <th className="text-left py-2">Payload</th>
                <th className="text-left py-2">When</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r:any)=>(
                <tr key={r.id} className="border-b border-slate-900">
                  <td><span className="px-2 py-0.5 rounded-full border border-slate-700 text-xs">{r.type.toUpperCase()}</span></td>
                  <td className="py-2">{r.area}</td>
                  <td className="py-2">
                    {r.type === "sms" && r.payload?.text}
                    {r.type === "url" && r.payload?.url}
                    {r.type === "voip" && r.payload?.phone}
                  </td>
                  <td className="py-2">{new Date(r.created_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex gap-2 mt-3">
          <button className="px-3 py-1.5 rounded-md border border-slate-700 bg-slate-900 text-slate-300" disabled>Run Models (soon)</button>
          <button className="px-3 py-1.5 rounded-md border border-slate-700 bg-slate-900 text-slate-300" disabled>Export CSV (soon)</button>
          <button className="px-3 py-1.5 rounded-md border border-slate-700 bg-slate-900 text-slate-300" disabled>Share to Dept (soon)</button>
          <button className="px-3 py-1.5 rounded-md bg-blue-600 text-white" disabled>Create Alert (soon)</button>
        </div>
      </div>
    </div>
  );
}
