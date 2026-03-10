import { useParams, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './Detail.css'

export default function Detail() {
  const { slug } = useParams()
  const name = decodeURIComponent(slug)

  return (
    <div className="page">
      <Navbar />
      <main className="detail-content">
        <div className="detail-breadcrumb">
          <Link to="/info">← 功能介绍</Link>
        </div>
        <h1>{name}</h1>
        <div className="detail-placeholder">
          <div className="placeholder-icon">🚧</div>
          <h2>详细内容即将上线</h2>
          <p>「{name}」的详细介绍、截图及使用说明正在整理中，敬请期待。</p>
          <Link to="/info" className="btn btn-primary">返回功能介绍</Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}
