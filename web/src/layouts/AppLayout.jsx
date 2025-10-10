import { NavLink, Outlet } from 'react-router-dom'

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-background text-text font-body">
      <header className="bg-white border-b">
        <nav className="mx-auto max-w-6xl flex items-center gap-6 p-4">
          <div className="text-xl font-heading text-primary">MWJOOD</div>
          <NavLink to="/" className="hover:text-primary">Home</NavLink>
          <NavLink to="/dashboard" className="hover:text-primary">Dashboard</NavLink>
          <NavLink to="/articles" className="hover:text-primary">Articles</NavLink>
          <NavLink to="/strategy" className="hover:text-primary">Strategy Room</NavLink>
          <NavLink to="/children" className="hover:text-primary">Your Children</NavLink>
          <NavLink to="/settings" className="hover:text-primary">Settings</NavLink>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl p-6">
        <Outlet />
      </main>
    </div>
  )
}
