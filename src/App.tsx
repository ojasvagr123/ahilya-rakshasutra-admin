import { useEffect, useState } from "react";
import LoginPage from "./Pages/LoginPage";
import Dashboard from "./Pages/Dashboard";
export default function App() {
  const [authed, setAuthed] = useState(false);
  useEffect(() => { setAuthed(!!localStorage.getItem("token")); }, []);
  return authed ? <Dashboard /> : <LoginPage onAuthed={()=>setAuthed(true)} />;
}
