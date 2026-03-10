import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { modules } from '../data/modules'
import './Info.css'

function toSlug(name) {
  return encodeURIComponent(name)
}

export default function Info() {
  return (
    <div className="page">
      <Navbar />

      <main className="info-content">
        <section className="info-hero">
          <h1>Web前台功能介绍</h1>
          <p>掌上运维系统Web端涵盖企业级看板、故障统计、设备管理、物料管理等完整模块，全面覆盖现场运维管理需求。</p>
        </section>

        {/* Module Nav */}
        <nav className="module-nav">
          {modules.map((mod) => (
            <a key={mod.category} href={`#${mod.category}`} className="module-nav-item">
              <span>{mod.icon}</span>
              <span>{mod.category}</span>
            </a>
          ))}
        </nav>

        {modules.map((mod) => (
          <section key={mod.category} id={mod.category} className="info-section">
            <h2><span className="info-icon">{mod.icon}</span>{mod.category}</h2>
            <p className="section-desc">{mod.desc}</p>
            <div className="info-grid">
              {mod.items.map((item) => (
                <Link key={item.name} to={`/info/${toSlug(item.name)}`} className="info-card">
                  <h3>{item.name}</h3>
                  <p>{item.desc}</p>
                  <span className="card-link">查看详情 →</span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </main>

      <Footer />
    </div>
  )
}
