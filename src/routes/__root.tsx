import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { Users, LogIn } from 'lucide-react'

export const Route = createRootRoute({
  component: () => (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <nav style={{
        background: 'var(--surface)',
        borderBottom: '1px solid var(--border)',
        padding: '0 2rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        height: '60px',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginRight: 'auto' }}>
          <div style={{
            width: 32, height: 32, background: 'var(--accent)', borderRadius: 8,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ fontFamily: 'Syne', fontWeight: 800, color: '#fff', fontSize: 14 }}>U</span>
          </div>
          <span style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 16, color: 'var(--text)' }}>UserApp</span>
        </div>
        <NavLink to="/login" icon={<LogIn size={15} />} label="Login" />
        <NavLink to="/register" icon={null} label="Register" />
        <NavLink to="/users" icon={<Users size={15} />} label="Users" />
      </nav>
      <Outlet />
    </div>
  ),
})

function NavLink({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <Link
      to={to}
      style={{ textDecoration: 'none' }}
      activeProps={{ style: { color: 'var(--accent-light)' } }}
    >
      {({ isActive }) => (
        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.35rem',
          padding: '0.4rem 0.9rem', borderRadius: 8,
          background: isActive ? 'var(--accent-dim)' : 'transparent',
          color: isActive ? 'var(--accent-light)' : 'var(--text-muted)',
          fontSize: 14, fontWeight: 500, cursor: 'pointer',
          transition: 'all 0.15s',
          border: isActive ? '1px solid rgba(99,102,241,0.3)' : '1px solid transparent',
        }}>
          {icon}
          {label}
        </div>
      )}
    </Link>
  )
}
