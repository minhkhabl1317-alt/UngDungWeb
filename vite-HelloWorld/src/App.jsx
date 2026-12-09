import { useMemo, useState } from 'react'
import './App.css'

const destinations = [
  {
    name: 'Vịnh Hạ Long',
    region: 'Quảng Ninh · Miền Bắc',
    category: 'Biển đảo',
    image:
      'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1000&q=85',
    description: 'Kỳ quan đá vôi giữa làn nước xanh ngọc.',
    days: '3 ngày 2 đêm',
    icon: '✦',
  },
  {
    name: 'Phố cổ Hội An',
    region: 'Quảng Nam · Miền Trung',
    category: 'Văn hóa',
    image:
      'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=1000&q=85',
    description: 'Thả bước giữa những mái nhà vàng và đèn lồng.',
    days: '2 ngày 1 đêm',
    icon: '⌂',
  },
  {
    name: 'Ruộng bậc thang Sa Pa',
    region: 'Lào Cai · Miền Bắc',
    category: 'Núi rừng',
    image:
      'https://images.unsplash.com/photo-1513415277900-a62401e19be4?auto=format&fit=crop&w=1000&q=85',
    description: 'Chạm mây trời trên những triền núi Tây Bắc.',
    days: '4 ngày 3 đêm',
    icon: '⌁',
  },
  {
    name: 'Cố đô Huế',
    region: 'Thừa Thiên Huế · Miền Trung',
    category: 'Văn hóa',
    image:
      'https://images.unsplash.com/photo-1573270689103-d7a4e42b609a?auto=format&fit=crop&w=1000&q=85',
    description: 'Lắng nghe câu chuyện vàng son bên dòng Hương.',
    days: '2 ngày 1 đêm',
    icon: '⌂',
  },
  {
    name: 'Đảo ngọc Phú Quốc',
    region: 'Kiên Giang · Miền Nam',
    category: 'Biển đảo',
    image:
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=85',
    description: 'Đón hoàng hôn dịu êm trên bờ cát trắng.',
    days: '3 ngày 2 đêm',
    icon: '☼',
  },
  {
    name: 'Đà Lạt mộng mơ',
    region: 'Lâm Đồng · Tây Nguyên',
    category: 'Núi rừng',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85',
    description: 'Một chuyến trốn phố giữa rừng thông và sương.',
    days: '3 ngày 2 đêm',
    icon: '♧',
  },
]

const categories = ['Tất cả', 'Biển đảo', 'Văn hóa', 'Núi rừng']

function App() {
  const [activeCategory, setActiveCategory] = useState('Tất cả')
  const [query, setQuery] = useState('')

  const filteredDestinations = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('vi')

    return destinations.filter((destination) => {
      const matchesCategory =
        activeCategory === 'Tất cả' || destination.category === activeCategory
      const matchesQuery =
        !normalizedQuery ||
        `${destination.name} ${destination.region} ${destination.category}`
          .toLocaleLowerCase('vi')
          .includes(normalizedQuery)

      return matchesCategory && matchesQuery
    })
  }, [activeCategory, query])

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Đi Việt Nam - Trang chủ">
          <span className="brand-mark">✳</span>
          <span><span className="brand-accent">VIET NAM</span></span>
        </a>
        <nav className="main-nav" aria-label="Điều hướng chính">
          <a className="nav-active" href="#home">Trang chủ</a>
          <a href="#destinations">Điểm đến</a>
          <a href="#about">Về chúng tôi</a>
        </nav>
        <a className="header-cta" href="#destinations">
          Lên lịch khám phá <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-content">
          <span className="eyebrow"><span />Mkey - Truong Minh Kha</span>
          <h1>Mỗi miền đất,<br />một <em>chút thương nhớ.</em></h1>
          <p>
            Từ núi cao mây phủ đến biển xanh cát trắng — cùng đi và cảm nhận
            vẻ đẹp Việt Nam theo cách của riêng bạn.
          </p>
          <a className="hero-button" href="#destinations">
            Khám phá ngay <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="hero-caption">
          <span className="caption-line" />
          <span>Vịnh Hạ Long, Quảng Ninh</span>
          <span className="caption-index">01 / 06</span>
        </div>
        <div className="hero-stamp" aria-label="Việt Nam">
          <span>VIỆT NAM</span>
          <strong>✳</strong>
          <small>21°01&apos;B · 105°51&apos;Đ</small>
        </div>
      </section>

      <section className="search-section" aria-label="Tìm điểm đến">
        <div className="search-intro">
          <span className="section-kicker">HÀNH TRÌNH CỦA BẠN</span>
          <h2>Đi đâu cũng thấy <em>thân quen.</em></h2>
        </div>
        <label className="search-box">
          <span className="search-icon" aria-hidden="true">⌕</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Bạn muốn đi đâu?"
            aria-label="Tìm theo tên hoặc khu vực"
          />
          <a className="search-submit" href="#destinations" aria-label="Xem điểm đến">
            →
          </a>
        </label>
      </section>

      <section className="destinations-section" id="destinations">
        <div className="section-heading">
          <div>
            <span className="section-kicker">GỢI Ý TỪ ĐI VIỆT NAM</span>
            <h2>Chọn miền <em>thương nhớ</em></h2>
          </div>
          <p>Mỗi hành trình là một lát cắt thật đẹp<br />của quê hương mình.</p>
        </div>

        <div className="destination-toolbar">
          <div className="category-list" role="group" aria-label="Lọc theo chủ đề">
            {categories.map((category) => (
              <button
                className={activeCategory === category ? 'category active' : 'category'}
                key={category}
                onClick={() => setActiveCategory(category)}
                type="button"
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>
          <span className="result-count">
            {filteredDestinations.length.toString().padStart(2, '0')} ĐIỂM ĐẾN
          </span>
        </div>

        {filteredDestinations.length > 0 ? (
          <div className="destination-grid">
            {filteredDestinations.map((destination, index) => (
              <article className="destination-card" key={destination.name}>
                <a className="destination-image" href="#about" aria-label={`Tìm hiểu ${destination.name}`}>
                  <img src={destination.image} alt={destination.name} loading="lazy" />
                  <span className="image-number">0{index + 1}</span>
                  <span className="card-arrow" aria-hidden="true">↗</span>
                </a>
                <div className="card-meta">
                  <span>{destination.region}</span>
                  <span className="card-category">{destination.category}</span>
                </div>
                <h3>{destination.name}</h3>
                <p className="card-description">{destination.description}</p>
                <div className="card-footer">
                  <span><span className="tiny-sun">{destination.icon}</span> {destination.days}</span>
                  <a href="#about" aria-label={`Xem hành trình ${destination.name}`}>Khám phá <span>↗</span></a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span aria-hidden="true">⌕</span>
            <h3>Chưa tìm thấy điểm đến phù hợp</h3>
            <p>Thử một tên địa danh khác hoặc chọn “Tất cả” nhé.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setActiveCategory('Tất cả')
              }}
            >
              Xóa bộ lọc
            </button>
          </div>
        )}
      </section>

      <section className="quote-section" id="about">
        <div className="quote-decoration" aria-hidden="true">“</div>
        <span className="section-kicker">ĐI ĐỂ YÊU HƠN</span>
        <blockquote>
          “Việt Nam mình đẹp lắm — chỉ cần đi một chuyến,<br />
          bạn sẽ muốn đi thêm nhiều chuyến nữa.”
        </blockquote>
        <div className="quote-signature"><span /> Một lời nhắn từ Đi Việt Nam</div>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">✳</span>
          <span>đi<span className="brand-accent">ViệtNam</span></span>
        </a>
        <span>Đi gần hơn, thương nhiều hơn.</span>
        <a href="#home">Lên đầu trang ↑</a>
      </footer>
    </main>
  )
}

export default App
