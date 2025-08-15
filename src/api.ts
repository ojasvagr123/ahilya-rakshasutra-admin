import axios from "axios";
const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8080";
export const api = axios.create({ baseURL: API_BASE });
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
export async function login(phone: string, password: string) {
  const { data } = await api.post("/auth/login", { phone, password });
  localStorage.setItem("token", data.token.access_token);
  localStorage.setItem("user", JSON.stringify(data.user));
  return data;
}
export async function getSummary() {
  const { data } = await api.get("/admin/summary");
  return data as { counts: { sms:number; url:number; voip:number; honeypot:number }, latest:any[] };
}
export async function getHeatmap() {
  const { data } = await api.get("/admin/heatmap");
  return data as { id:number; lat:number; lon:number; type:"sms"|"url"|"voip" }[];
}
export async function getReports(type: "all"|"sms"|"url"|"voip" = "all", limit = 200) {
  const { data } = await api.get(`/admin/reports?type=${type}&limit=${limit}`);
  return data as any[];
}
export function logout() { localStorage.removeItem("token"); localStorage.removeItem("user"); }
