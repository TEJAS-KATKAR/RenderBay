import { Outlet } from 'react-router-dom'
import Navbar from '../components/navbar/Navbar'

export default function AppLayout() {
  return <div className="app-shell"><Navbar /><main className="page-content"><Outlet /></main><footer className="site-footer"><span>Renderbay UI Library</span><span>Interface building blocks</span></footer></div>
}
