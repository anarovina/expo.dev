import { useState } from 'react'
import type { User } from '../App'
import './Dashboard.css'

interface Props { user: User; onLogout: () => void }

const PROJECTS = [
  { id: 1, name: 'my-expo-app', platform: 'iOS / Android', status: 'published', lang: 'TypeScript', updated: '2h atrás', builds: 24, stars: 3 },
  { id: 2, name: 'expo-camera-demo', platform: 'Android', status: 'building', lang: 'JavaScript', updated: '5h atrás', builds: 7, stars: 1 },
  { id: 3, name: 'portfolio-app', platform: 'iOS', status: 'draft', lang: 'TypeScript', updated: '1d atrás', builds: 2, stars: 0 },
]

const STATS = [
  { label: 'Projetos', value: '3', icon: '📦', color: '#4630EB' },
  { label: 'Builds totais', value: '33', icon: '🔨', color: '#0AC97A' },
  { label: 'Publicados', value: '1', icon: '🚀', color: '#7B61FF' },
  { label: 'Plano', value: 'Free', icon: '⭐', color: '#FF6EB4' },
]

const statusConfig: Record<string, { label: string; color: string }> = {
  published: { label: 'Publicado', color: '#0AC97A' },
  building:  { label: 'Compilando', color: '#F59E0B' },
  draft:     { label: 'Rascunho', color: 'rgba(255,255,255,0.35)' },
}

export default function Dashboard({ user, onLogout }: Props) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="dash-root">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <svg width="28" height="28" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="50" fill="url(#dg)" />
            <text x="50" y="66" textAnchor="middle" fontSize="52" fontWeight="900" fill="white" fontFamily="Inter">e</text>
            <defs><linearGradient id="dg" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor="#4630EB"/><stop offset="100%" stopColor="#7B61FF"/></linearGradient></defs>
          </svg>
          <span className="sidebar-brand">expo<b>.dev</b></span>
        </div>

        <nav className="sidebar-nav">
          {[
            { icon: '🏠', label: 'Início', id: 'nav-home', active: true },
            { icon: '📦', label: 'Projetos', id: 'nav-projects' },
            { icon: '🔨', label: 'Builds', id: 'nav-builds' },
            { icon: '📱', label: 'Preview', id: 'nav-preview' },
            { icon: '📊', label: 'Analytics', id: 'nav-analytics' },
            { icon: '⚙️', label: 'Configurações', id: 'nav-settings' },
          ].map(item => (
            <button key={item.id} id={item.id} className={`nav-item ${item.active ? 'active' : ''}`}>
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-chip">
            <div className="user-avatar">{user.name[0].toUpperCase()}</div>
            <div className="user-info">
              <span className="user-name">{user.name}</span>
              <span className="user-plan">{user.plan}</span>
            </div>
          </div>
          <button id="btn-logout" className="logout-btn" onClick={onLogout} title="Sair">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="dash-main">
        {/* Topbar */}
        <header className="dash-topbar">
          <button id="btn-menu" className="menu-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
          <div className="topbar-search">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input id="search-projects" type="text" placeholder="Buscar projetos..." className="search-input" />
          </div>
          <button id="btn-new-project" className="new-project-btn">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Novo Projeto
          </button>
        </header>

        <div className="dash-content">
          {/* Welcome */}
          <div className="welcome-section" style={{ animation: 'fadeIn 0.4s ease forwards' }}>
            <h1 className="welcome-title">Olá, <span>{user.name}</span> 👋</h1>
            <p className="welcome-sub">Aqui está um resumo da sua plataforma hoje.</p>
          </div>

          {/* Stats */}
          <div className="stats-grid" style={{ animation: 'fadeIn 0.5s 0.1s ease both' }}>
            {STATS.map(s => (
              <div key={s.label} className="stat-card">
                <div className="stat-icon" style={{ background: `${s.color}22`, border: `1px solid ${s.color}44` }}>
                  <span>{s.icon}</span>
                </div>
                <div className="stat-info">
                  <span className="stat-value" style={{ color: s.color }}>{s.value}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Projects */}
          <section className="projects-section" style={{ animation: 'fadeIn 0.5s 0.2s ease both' }}>
            <div className="section-header">
              <h2 className="section-title">Meus Projetos</h2>
              <button id="btn-view-all" className="view-all-btn">Ver todos →</button>
            </div>
            <div className="projects-list">
              {PROJECTS.map((p, i) => (
                <div
                  key={p.id}
                  id={`project-${p.id}`}
                  className="project-card"
                  style={{ animation: `fadeIn 0.4s ${0.1 * i + 0.3}s ease both` }}
                >
                  <div className="project-icon-wrap">
                    <div className="project-icon">
                      {p.name.charAt(0).toUpperCase()}
                    </div>
                  </div>
                  <div className="project-info">
                    <div className="project-name-row">
                      <span className="project-name">{p.name}</span>
                      <span className="project-lang">{p.lang}</span>
                    </div>
                    <div className="project-meta">
                      <span className="project-platform">📱 {p.platform}</span>
                      <span className="project-updated">🕒 {p.updated}</span>
                      <span className="project-builds">🔨 {p.builds} builds</span>
                    </div>
                  </div>
                  <div className="project-right">
                    <span
                      className="project-status"
                      style={{
                        color: statusConfig[p.status].color,
                        background: `${statusConfig[p.status].color}18`,
                        borderColor: `${statusConfig[p.status].color}44`,
                      }}
                    >
                      {p.status === 'building' && <span className="status-dot building" />}
                      {statusConfig[p.status].label}
                    </span>
                    <button className="project-menu-btn" title="Opções">•••</button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CTA upgrade */}
          <div className="upgrade-banner" style={{ animation: 'fadeIn 0.5s 0.4s ease both' }}>
            <div className="upgrade-text">
              <h3>🚀 Faça upgrade para o plano Pro</h3>
              <p>Builds ilimitadas, updates Over-the-Air e suporte prioritário.</p>
            </div>
            <button id="btn-upgrade" className="upgrade-btn">Ver planos</button>
          </div>
        </div>
      </main>
    </div>
  )
}
