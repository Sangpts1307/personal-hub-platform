import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { MODULES } from '../config/modules';

export default function Layout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = (
    <nav className="space-y-1">
      {MODULES.map((mod) => {
        const Icon = mod.icon;
        return (
          <NavLink
            key={mod.key}
            to={mod.path}
            end={mod.path === '/'}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`
            }
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{mod.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 md:hidden">
        <span className="text-base font-bold tracking-tight text-slate-900">Personal Hub</span>
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-slate-200 bg-white p-3 md:hidden">{navLinks}</div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-60 md:flex-col md:border-r md:border-slate-200 md:bg-white md:p-4">
        <div className="mb-6 px-2">
          <h1 className="text-lg font-bold tracking-tight text-slate-900">Personal Hub</h1>
          <p className="text-xs text-slate-500">Modular MVC Workspace</p>
        </div>
        {navLinks}
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-5xl w-full mx-auto">{children}</main>
    </div>
  );
}
