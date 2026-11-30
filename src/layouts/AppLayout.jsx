import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { BREADCRUMBS, NAV_ITEMS } from '../routes';

const LINK_BASE =
  'flex items-center gap-gutter-sm px-3 py-2.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary';
const LINK_ACTIVE = 'bg-light-primary-tint text-light-on-primary-tint font-label text-label-lg';
const LINK_IDLE =
  'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface font-body text-body-md';

function Sidebar({ collapsed, onToggle }) {
  return (
    <aside
      className={`${collapsed ? 'w-[72px]' : 'w-[260px]'} shrink-0 min-h-screen bg-light-surface-container-lowest border-r border-light-outline-variant flex flex-col justify-between transition-colors duration-surface-enter`}
    >
      <div className="flex flex-col">
        <div className="h-16 px-gutter-md flex items-center justify-between border-b border-light-outline-variant">
          {!collapsed && (
            <div className="flex items-center gap-gutter-sm overflow-hidden">
              <div className="w-9 h-9 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">volunteer_activism</span>
              </div>
              <span className="font-headline text-title-md text-light-on-surface whitespace-nowrap">Bem Viver</span>
            </div>
          )}
          <button
            type="button"
            onClick={onToggle}
            aria-label={collapsed ? 'Expandir menu lateral' : 'Recolher menu lateral'}
            aria-expanded={!collapsed}
            className="p-1.5 rounded text-light-on-surface-variant hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">{collapsed ? 'menu' : 'menu_open'}</span>
          </button>
        </div>

        <nav aria-label="Menu principal" className="p-gutter-sm flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <div key={item.to} className="contents">
              {item.divider && <div className="my-1 border-t border-light-outline-variant/60"></div>}
              <NavLink
                to={item.to}
                end={item.end}
                title={collapsed ? item.label : undefined}
                className={({ isActive }) => `${LINK_BASE} ${isActive ? LINK_ACTIVE : LINK_IDLE}`}
              >
                <span className="material-symbols-outlined text-[20px] shrink-0" aria-hidden="true">{item.icon}</span>
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            </div>
          ))}
        </nav>
      </div>
    </aside>
  );
}

function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const crumbs = BREADCRUMBS[pathname] ?? [];

  return (
    <header className="h-16 bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-lg flex items-center justify-between gap-gutter-md">
      <div className="flex items-center gap-gutter-sm">
        <Link to="/" className="font-headline text-title-md text-light-on-surface hover:text-light-primary">Instituto Bem Viver</Link>
        {crumbs.map((c, i) => (
          <span key={i} className="flex items-center gap-gutter-sm">
            <span className="text-light-outline-variant" aria-hidden="true">/</span>
            {typeof c === 'string' ? (
              <span className="font-body text-body-md text-light-on-surface-variant">{c}</span>
            ) : (
              <Link to={c.to} className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary hover:underline">{c.label}</Link>
            )}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <div className="w-8 h-8 rounded-full bg-light-primary-tint text-light-on-primary-tint flex items-center justify-center font-label text-label-md">AP</div>
          <div className="flex flex-col">
            <span className="font-label text-label-md text-light-on-surface leading-tight">Ana Paula Ribeiro</span>
            <span className="font-body text-body-sm text-light-on-surface-variant leading-tight">Assistente Social</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => navigate('/login')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">logout</span>
          <span>Sair</span>
        </button>
      </div>
    </header>
  );
}

export default function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen flex bg-light-surface">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <Outlet />
      </div>
    </div>
  );
}
