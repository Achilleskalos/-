import { Link } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/">掌上运维系统</Link>
      </div>
      <ul className="navbar-links">
        <li><Link to="/">首页</Link></li>
        <li><Link to="/about">关于我们</Link></li>
        <li><Link to="/info">功能介绍</Link></li>
      </ul>
    </nav>
  )
}
