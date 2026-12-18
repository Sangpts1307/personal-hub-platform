import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { APP_CATEGORIES, APPS } from '../../config/modules';

export default function AppLauncherPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [query, setQuery] = useState('');

  const filteredApps = useMemo(() => {
    const q = query.trim().toLowerCase();
    return APPS.filter((app) => {
      const matchCategory = selectedCategory === 'all' || app.category === selectedCategory;
      const matchQuery =
        !q ||
        app.name.toLowerCase().includes(q) ||
        app.description.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [selectedCategory, query]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-teal-950 to-slate-900 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-8 md:flex-row md:gap-10 md:px-8 md:py-12">
        {/* Left Category Sidebar */}
        <aside className="w-full shrink-0 md:w-56 md:pt-16">
          <div className="mb-4 px-3 md:mb-6">
            <h1 className="text-sm font-bold uppercase tracking-wider text-teal-300">
              Personal Hub
            </h1>
            <p className="mt-0.5 text-xs text-slate-400">Modular MVC Workspace</p>
          </div>
          <nav className="flex flex-wrap gap-1.5 md:flex-col md:gap-1">
            {APP_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`rounded-lg px-3 py-2.5 text-left text-xs font-semibold uppercase tracking-wide transition md:w-full ${
                    active
                      ? 'border-l-2 border-teal-400 bg-white/10 text-teal-300'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Launcher Area */}
        <main className="flex-1">
          {/* Top Search & Helper */}
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm kiếm ứng dụng nhanh..."
                className="w-full rounded-xl border border-white/15 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-400 backdrop-blur-xs focus:border-teal-400/60 focus:bg-white/10 focus:outline-none"
              />
            </div>
            <p className="text-xs text-slate-400">
              Nhấn vào bất kỳ ứng dụng nào để bắt đầu làm việc ngay.
            </p>
          </div>

          {/* App Grid */}
          {filteredApps.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-10 text-center text-sm text-slate-400">
              Không tìm thấy ứng dụng phù hợp.
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredApps.map((app) => {
                const Icon = app.icon;
                return (
                  <Link
                    key={app.key}
                    to={app.path}
                    className="group flex flex-col items-center rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition hover:-translate-y-0.5 hover:border-teal-400/40 hover:bg-white/10"
                  >
                    <div
                      className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg transition group-hover:scale-105 ${app.iconBg}`}
                    >
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <h2 className="text-sm font-semibold text-white">{app.name}</h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {app.description}
                    </p>
                  </Link>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
