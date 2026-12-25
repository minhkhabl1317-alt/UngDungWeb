function Header({ profile, onOpenProfile }) {
  function scrollToSection(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <button
          type="button"
          className="brand brand-button"
          onClick={() => scrollToSection("trang-chu")}
          aria-label="Về đầu trang"
        >
          <span className="brand-mark" aria-hidden="true">L</span>
          <span className="brand-copy">
            <strong>Letters Social</strong>
            <small>Học hỏi · Kết nối · Chia sẻ</small>
          </span>
        </button>

        <nav className="main-navbar" aria-label="Điều hướng chính">
          <button type="button" onClick={() => scrollToSection("trang-chu")}>
            Trang chủ
          </button>
          <button type="button" onClick={() => scrollToSection("bang-tin")}>
            Bảng tin
          </button>
          <button type="button" onClick={() => scrollToSection("chu-de")}>
            Chủ đề
          </button>
        </nav>

        <div className="header-actions">
          <div className="header-community">
            <span className="online-dot" />
            <span>Cộng đồng</span>
          </div>
          <button
            type="button"
            className="profile-avatar-button"
            onClick={onOpenProfile}
            aria-label={`Chỉnh sửa hồ sơ của ${profile.name}`}
            title="Chỉnh sửa hồ sơ"
          >
            <img src={profile.avatar} alt="" />
            <span className="profile-status" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
