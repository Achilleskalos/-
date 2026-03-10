import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './About.css'

export default function About() {
  return (
    <div className="page">
      <Navbar />

      <main className="about-content">

        <section className="about-hero">
          <h1>关于我们</h1>
          <p>掌上运维系统致力于为隧道施工项目提供一体化数字化运维解决方案</p>
        </section>

        <section className="about-section">
          <h2>项目背景</h2>
          <p>
            在当前的工作推进中，各部门日常交接班的信息传递效率、设备维保的响应及时性以及仓储管理的精细化程度，
            直接影响着整体工作的运转效能。
          </p>
          <p>
            胶州湾第二海底隧道工程 TJ-06标段海底公路隧道项目，率先引入本系统并应用于日常工作场景，
            通过系统对交接班记录进行规范化填写、实时查看与便捷导出，有效避免了信息遗漏与传递偏差；
            借助设备维保模块的流程化管理，显著提升了故障处理效率与设备完好率；
            依托仓储管理功能的数字化运作，实现了物资库存的精准把控与高效调配。
          </p>
          <p>
            经过一段时间的实际运行，本系统在项目中展现出稳定可靠的性能，各项功能贴合实际工作需求，
            极大地优化了工作流程、降低了管理成本，得到了项目团队的广泛认可。
          </p>
        </section>

        <section className="about-section">
          <h2>产品愿景</h2>
          <p>
            本次推行系统，旨在提升效率、强化管理标准、促进数据互通，助力效能与管理水平全面提升。
            为进一步提升局内项目的工作协同效率、统一管理标准、强化数据互通，
            实现全局工作效能的整体提升。
          </p>
        </section>

        <section className="about-section">
          <h2>交付周期</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div>
                <h3>签订合同</h3>
                <p>项目正式启动</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div>
                <h3>第50天</h3>
                <p>平台完成研发，开始上线试运行</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div>
                <h3>第65天</h3>
                <p>正式交付完成</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div>
                <h3>运维期1年</h3>
                <p>软件运维保障，硬件按保质期质保</p>
              </div>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>运行环境</h2>
          <div className="env-grid">
            <div className="env-card">
              <h3>服务器端</h3>
              <ul>
                <li>CPU：8核及以上</li>
                <li>内存：32GB及以上</li>
                <li>存储：系统盘200GB / 硬盘1T</li>
                <li>网络：256Mbps</li>
                <li>操作系统：Windows Server 2016及以上</li>
              </ul>
            </div>
            <div className="env-card">
              <h3>PC端</h3>
              <ul>
                <li>操作系统：Windows 10及以上</li>
                <li>浏览器：谷歌、火狐</li>
                <li>处理器：Intel i7-12700H 2.30GHz以上</li>
                <li>内存：8GB以上</li>
              </ul>
            </div>
            <div className="env-card">
              <h3>移动端</h3>
              <ul>
                <li>Android 9及以上版本</li>
                <li>iOS 12及以上版本</li>
              </ul>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  )
}
