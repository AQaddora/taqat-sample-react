import { useState } from 'react'
import './App.css'

const stats = [
  { label: 'Apps Hosted', value: '24', delta: '+3 this week' },
  { label: 'Active Deploys', value: '18', delta: '75% uptime' },
  { label: 'Students', value: '142', delta: '+12 this month' },
  { label: 'Stacks', value: '6', delta: 'React • Next • Nuxt • Express • Laravel • .NET' },
]

const chartData = [
  { name: 'Mon', deploys: 4 },
  { name: 'Tue', deploys: 7 },
  { name: 'Wed', deploys: 5 },
  { name: 'Thu', deploys: 9 },
  { name: 'Fri', deploys: 11 },
  { name: 'Sat', deploys: 6 },
  { name: 'Sun', deploys: 3 },
]

const maxDeploys = Math.max(...chartData.map(d => d.deploys))

export default function App() {
  const [activeStack, setActiveStack] = useState('React + Vite')
  const stacks = ['React + Vite', 'Next.js', 'Nuxt 3', 'Express', 'Laravel', 'ASP.NET']

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">⚡</span>
            <span className="logo-text">TAQAT <span className="logo-accent">Hosting</span></span>
          </div>
          <nav className="nav">
            <a href="https://taqat.academy" className="nav-link">Academy</a>
            <a href="https://sso.taqat.work" className="nav-btn">تسجيل الدخول</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-badge">React + Vite Sample</div>
          <h1 className="hero-title">استضافة حديثة<br/><span className="accent">لمطوري الغد</span></h1>
          <p className="hero-sub">Deploy your React app in seconds with TAQAT Academy Hosting — Nixpacks-powered, zero-config, always on.</p>
        </section>

        <section className="stats-grid">
          {stats.map(s => (
            <div key={s.label} className="stat-card">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-delta">{s.delta}</div>
            </div>
          ))}
        </section>

        <section className="chart-section">
          <h2 className="section-title">Weekly Deployments</h2>
          <div className="chart">
            {chartData.map(d => (
              <div key={d.name} className="bar-wrap">
                <div className="bar-label-top">{d.deploys}</div>
                <div className="bar" style={{ height: `${(d.deploys / maxDeploys) * 100}%` }} />
                <div className="bar-label">{d.name}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="stacks-section">
          <h2 className="section-title">Supported Stacks</h2>
          <div className="stacks">
            {stacks.map(s => (
              <button
                key={s}
                className={`stack-btn ${activeStack === s ? 'active' : ''}`}
                onClick={() => setActiveStack(s)}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="stack-info">
            <p>Currently previewing: <strong>{activeStack}</strong></p>
            <p>All stacks are deployed using <span className="accent">Nixpacks</span> — just push your code.</p>
          </div>
        </section>

        <section className="arabic-section" dir="rtl">
          <div className="arabic-inner">
            <h2 className="arabic-title">مرحباً بك في طاقت</h2>
            <p className="arabic-text">
              منصة طاقت للاستضافة توفر بيئة نشر متكاملة لطلاب البرمجة،
              مع دعم كامل لأحدث التقنيات والأطر البرمجية.
              انشر مشروعك بضغطة زر وشارك إبداعك مع العالم.
            </p>
            <a href="https://taqat.academy" className="arabic-link">ابدأ رحلتك الآن ←</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <span className="footer-brand">⚡ TAQAT Academy</span>
          <div className="footer-links">
            <a href="https://taqat.academy">Academy</a>
            <a href="https://sso.taqat.work">SSO Login</a>
            <a href="https://brightgaza.com">Bright Gaza</a>
          </div>
          <span className="footer-copy">Stack: React + Vite · Hosted on TAQAT Hosting</span>
        </div>
      </footer>
    </div>
  )
}
