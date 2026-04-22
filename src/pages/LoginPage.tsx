import { useState, FormEvent } from 'react'
import './LoginPage.css'

interface Props { onLogin: (email: string, password: string) => void }

export default function LoginPage({ onLogin }: Props) {
  const [tab, setTab] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPass, setShowPass] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    if (!email || !password) { setError('Preencha todos os campos.'); return }
    if (password.length < 6) { setError('Senha deve ter ao menos 6 caracteres.'); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    onLogin(email, password)
  }

  return (
    <div className="login-root">
      {/* Background animated blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />
      <div className="grid-overlay" />

      {/* Orbiting logo */}
      <div className="logo-orbit-wrapper">
        <div className="orbit-ring ring-1">
          <span className="orbit-dot dot-react" title="React Native">⚛</span>
        </div>
        <div className="orbit-ring ring-2">
          <span className="orbit-dot dot-ts" title="TypeScript">TS</span>
        </div>
        <div className="orbit-ring ring-3">
          <span className="orbit-dot dot-eas" title="EAS Build">🔨</span>
        </div>
        <div className="logo-center">
          <svg width="44" height="44" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="50" fill="url(#grad)" />
            <text x="50" y="66" textAnchor="middle" fontSize="52" fontWeight="900" fill="white" fontFamily="Inter">e</text>
            <defs>
              <linearGradient id="grad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#4630EB" />
                <stop offset="100%" stopColor="#7B61FF" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Card */}
      <div className="login-card" style={{ animation: 'fadeInScale 0.5s ease forwards' }}>
        <div className="login-header">
          <h1 className="login-brand">expo<span>.dev</span></h1>
          <p className="login-tagline">Build, Ship, and Iterate Faster</p>
        </div>

        {/* Tabs */}
        <div className="login-tabs">
          <button
            id="tab-login"
            className={`tab-btn ${tab === 'login' ? 'active' : ''}`}
            onClick={() => { setTab('login'); setError('') }}
          >Entrar</button>
          <button
            id="tab-signup"
            className={`tab-btn ${tab === 'signup' ? 'active' : ''}`}
            onClick={() => { setTab('signup'); setError('') }}
          >Criar conta</button>
          <div className={`tab-indicator ${tab === 'signup' ? 'right' : ''}`} />
        </div>

        {/* Social login */}
        <div className="social-btns">
          <button id="btn-github" className="social-btn" onClick={() => onLogin('github@expo.dev', 'github123')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z"/>
            </svg>
            GitHub
          </button>
          <button id="btn-google" className="social-btn" onClick={() => onLogin('google@expo.dev', 'google123')}>
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09Z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84Z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"/>
            </svg>
            Google
          </button>
        </div>

        <div className="divider"><span>ou continue com e-mail</span></div>

        {/* Form */}
        <form id="login-form" className="login-form" onSubmit={handleSubmit}>
          {tab === 'signup' && (
            <div className="field-group">
              <label htmlFor="field-name">Nome completo</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                </span>
                <input
                  id="field-name"
                  type="text"
                  className="login-input"
                  placeholder="Seu nome"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  autoComplete="name"
                />
              </div>
            </div>
          )}

          <div className="field-group">
            <label htmlFor="field-email">E-mail</label>
            <div className="input-wrapper">
              <span className="input-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 7L2 7"/></svg>
              </span>
              <input
                id="field-email"
                type="email"
                className="login-input"
                placeholder="voce@exemplo.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="field-group">
            <div className="label-row">
              <label htmlFor="field-password">Senha</label>
              {tab === 'login' && (
                <button type="button" id="btn-forgot" className="forgot-link">Esqueci minha senha</button>
              )}
            </div>
            <div className="input-wrapper">
              <span className="input-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              </span>
              <input
                id="field-password"
                type={showPass ? 'text' : 'password'}
                className="login-input"
                placeholder={tab === 'login' ? '••••••••' : 'Mínimo 6 caracteres'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                autoComplete={tab === 'login' ? 'current-password' : 'new-password'}
                required
              />
              <button
                type="button"
                id="btn-show-pass"
                className="pass-toggle"
                onClick={() => setShowPass(!showPass)}
                aria-label={showPass ? 'Ocultar senha' : 'Mostrar senha'}
              >
                {showPass
                  ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                  : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8Z"/><circle cx="12" cy="12" r="3"/></svg>
                }
              </button>
            </div>
          </div>

          {error && (
            <div className="error-banner" role="alert">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              {error}
            </div>
          )}

          <button
            id="btn-submit"
            type="submit"
            className={`submit-btn ${loading ? 'loading' : ''}`}
            disabled={loading}
          >
            {loading
              ? <><span className="spinner" /><span>Autenticando...</span></>
              : tab === 'login' ? 'Entrar na plataforma' : 'Criar minha conta'
            }
          </button>
        </form>

        {tab === 'login' && (
          <p className="switch-text">
            Não tem conta?{' '}
            <button id="btn-switch-signup" className="switch-link" onClick={() => setTab('signup')}>
              Criar agora — é grátis
            </button>
          </p>
        )}

        <p className="terms-text">
          Ao continuar, você concorda com os{' '}
          <a id="link-terms" href="#" className="terms-link">Termos de Uso</a> e a{' '}
          <a id="link-privacy" href="#" className="terms-link">Política de Privacidade</a>.
        </p>
      </div>
    </div>
  )
}
