import { useEffect, useRef, useState } from "react";

function ProfileModal({ profile, onClose, onSave }) {
  const [draft, setDraft] = useState(profile);
  const [error, setError] = useState("");
  const dialogRef = useRef(null);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleEscape);
    document.body.classList.add("modal-open");
    dialogRef.current?.querySelector("input")?.focus();

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.classList.remove("modal-open");
    };
  }, [onClose]);

  function handleAvatar(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Vui lòng chọn một tệp hình ảnh.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setError("Ảnh đại diện không được vượt quá 2 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setDraft((current) => ({ ...current, avatar: String(reader.result) }));
      setError("");
    };
    reader.readAsDataURL(file);
  }

  function submit(event) {
    event.preventDefault();
    const name = draft.name.trim();
    if (name.length < 2) {
      setError("Tên hiển thị cần ít nhất 2 ký tự.");
      return;
    }
    onSave({ ...draft, name });
  }

  return (
    <div
      className="profile-modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="profile-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-modal-title"
        ref={dialogRef}
      >
        <div className="profile-modal-heading">
          <div>
            <span className="eyebrow">HỒ SƠ CÁ NHÂN</span>
            <h2 id="profile-modal-title">Chỉnh sửa thông tin</h2>
          </div>
          <button
            type="button"
            className="profile-modal-close"
            onClick={onClose}
            aria-label="Đóng"
          >
            ×
          </button>
        </div>

        <form onSubmit={submit} className="profile-form">
          <div className="profile-avatar-editor">
            <img src={draft.avatar} alt="Ảnh đại diện xem trước" />
            <label className="avatar-upload-button" htmlFor="profile-avatar">
              Thay ảnh đại diện
            </label>
            <input
              id="profile-avatar"
              type="file"
              accept="image/*"
              onChange={handleAvatar}
            />
          </div>

          <div className="profile-fields">
            <label htmlFor="profile-name">
              Tên hiển thị
              <input
                id="profile-name"
                type="text"
                value={draft.name}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, name: event.target.value }))
                }
              />
            </label>
            <label htmlFor="profile-role">
              Vai trò
              <input
                id="profile-role"
                type="text"
                value={draft.role}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, role: event.target.value }))
                }
              />
            </label>
            <label htmlFor="profile-bio">
              Giới thiệu
              <textarea
                id="profile-bio"
                rows="3"
                value={draft.bio}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, bio: event.target.value }))
                }
              />
            </label>
          </div>

          {error && <p className="profile-error" role="alert">{error}</p>}
          <div className="profile-modal-actions">
            <button type="button" className="button-secondary" onClick={onClose}>
              Hủy
            </button>
            <button type="submit" className="button-primary">
              Lưu thay đổi
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default ProfileModal;
