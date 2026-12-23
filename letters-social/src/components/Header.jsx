function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">L</span>
          <span className="brand-copy">
            <strong>Letters Social</strong>
            <small>Học hỏi · Kết nối · Chia sẻ</small>
          </span>
        </div>
        <div className="header-community">
          <span className="online-dot" />
          <span>Cộng đồng lớp học</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
