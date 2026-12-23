import { useRef, useState } from "react";

function Footer() {
  const feedbackRef = useRef(null);
  const [notice, setNotice] = useState("");

  function handleFeedbackSubmit(e) {
    e.preventDefault();
    const rawValue = feedbackRef.current.value.trim();

    if (!rawValue) {
      setNotice("Vui lòng nhập góp ý trước khi gửi.");
      return;
    }

    setNotice(`Đã ghi nhận góp ý: "${rawValue}"`);
    feedbackRef.current.value = "";
  }

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="brand-mark" aria-hidden="true">L</span>
          <div>
            <strong>Letters Social</strong>
            <p>Không gian học tập và sẻ chia của lớp.</p>
          </div>
        </div>
        <div className="footer-feedback">
          <div>
            <strong>Góp ý cho lớp học</strong>
            <p>Chia sẻ để chúng ta cùng làm tốt hơn.</p>
          </div>
          <form onSubmit={handleFeedbackSubmit} className="feedback-form">
            <label className="visually-hidden" htmlFor="feedback-input">
              Góp ý nhanh cho lớp học
            </label>
            <input
              id="feedback-input"
              ref={feedbackRef}
              type="text"
              placeholder="Viết góp ý của bạn..."
            />
            <button type="submit" className="button-primary">
              Gửi góp ý <span aria-hidden="true">→</span>
            </button>
          </form>
          {notice && <p className="feedback-notice" role="status">{notice}</p>}
        </div>
        <div className="footer-bottom">
          <span>© 2026 Letters Social Mini</span>
          <span>Được xây dựng cùng tinh thần học tập tích cực <span aria-hidden="true">✦</span></span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
