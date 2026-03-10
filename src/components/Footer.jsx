import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} 掌上运维系统 版权所有</p>
      <ul className="footer-links">
        <li><Link to="/">首页</Link></li>
        <li><Link to="/about">关于我们</Link></li>
        <li><Link to="/info">功能介绍</Link></li>
      </ul>
    </footer>
  )
}
