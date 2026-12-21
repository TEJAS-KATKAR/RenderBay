import { Outlet } from 'react-router-dom'
import Navbar from '../components/navbar/Navbar'

export default function AppLayout() {
  return <div className="app-shell"><div className="ambient ambient-a" /><div className="ambient ambient-b" /><Navbar /><main className="page-content"><Outlet /></main><footer className="site-footer"><span>© 2026 Renderbay Studio</span><span>Designed for the details <b>✳</b></span><span className="footer-status"><i /> All systems looking good</span></footer></div>
}
