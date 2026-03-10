import { useState } from 'react'
import { MapContainer, TileLayer } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { modules } from '../data/modules'
import './Home.css'

export default function Home() {
  const [activeTab, setActiveTab] = useState(null)
  const [openItem, setOpenItem] = useState(null)

  function selectTab(i) {
    if (activeTab === i) {
      setActiveTab(null)
      setOpenItem(null)
    } else {
      setActiveTab(i)
      setOpenItem(null)
    }
  }

  function selectItem(name) {
    setOpenItem(openItem === name ? null : name)
  }

  const activeMod = activeTab !== null ? modules[activeTab] : null

  return (
    <div className="page">
      <Navbar />

      <main className="dashboard">
        <h1 className="dashboard-title">首页看板</h1>

        {/* Satellite World Map */}
        <section className="map-section">
          <MapContainer
            center={[20, 0]}
            zoom={2}
            scrollWheelZoom={false}
            className="world-map"
            attributionControl={false}
            zoomControl={true}
          >
            <TileLayer
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
              attribution="Tiles &copy; Esri"
            />
          </MapContainer>
        </section>

        {/* Horizontal Tab Bar */}
        <section className="panel-section">
          <div className="tab-bar">
            {modules.map((mod, i) => (
              <button
                key={mod.category}
                className={`tab-btn ${activeTab === i ? 'active' : ''}`}
                onClick={() => selectTab(i)}
              >
                <span>{mod.icon}</span>
                <span>{mod.category}</span>
                <span className="tab-arrow">{activeTab === i ? '▲' : '▼'}</span>
              </button>
            ))}
          </div>

          {/* Expanded Panel */}
          {activeMod && (
            <div className="panel-body">
              <p className="panel-desc">{activeMod.desc}</p>
              <div className="panel-grid">
                {activeMod.items.map((item) => (
                  <div key={item.name}>
                    <button
                      className={`panel-card ${openItem === item.name ? 'active' : ''}`}
                      onClick={() => selectItem(item.name)}
                    >
                      <span className="panel-card-name">{item.name}</span>
                      <span className="panel-card-arrow">{openItem === item.name ? '✕' : '→'}</span>
                    </button>

                    {/* Inline detail */}
                    {openItem === item.name && (
                      <div className="item-detail">
                        <div className="item-detail-header">
                          <h3>{item.name}</h3>
                          <button className="item-close" onClick={() => setOpenItem(null)}>✕ 关闭</button>
                        </div>
                        <p className="item-detail-desc">{item.desc}</p>
                        <div className="item-placeholder">
                          <span>🚧</span>
                          <p>详细内容即将上线，敬请期待。</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  )
}
