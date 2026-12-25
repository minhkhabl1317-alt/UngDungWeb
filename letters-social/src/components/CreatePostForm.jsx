import { useState } from "react";

const MAX_CONTENT_LENGTH = 250;

function sanitizeText(rawText) {
  return rawText
    .replace(/<[^>]*>/g, "")
    .replace(/[ \t]+/g, " ")
    .trim();
}

function CreatePostForm({ onAddPost, sending = false }) {
  const [author, setAuthor] = useState("");
  const [topic, setTopic] = useState("React");
  const [content, setContent] = useState("");
  const [errors, setErrors] = useState({});

  function validateForm(cleanAuthor, cleanContent) {
    const nextErrors = {};

    if (!cleanAuthor) {
      nextErrors.author = "Vui lòng nhập tên tác giả.";
    } else if (cleanAuthor.length < 2) {
      nextErrors.author = "Tên tác giả phải có ít nhất 2 ký tự.";
    }

    if (!cleanContent) {
      nextErrors.content = "Nội dung bài viết không được để trống.";
    } else if (cleanContent.length < 5) {
      nextErrors.content = "Nội dung bài viết cần tối thiểu 5 ký tự.";
    } else if (cleanContent.length > MAX_CONTENT_LENGTH) {
      nextErrors.content = `Nội dung không được vượt quá ${MAX_CONTENT_LENGTH} ký tự.`;
    }

    return nextErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const cleanAuthor = sanitizeText(author);
    const cleanContent = sanitizeText(content);
    const validationErrors = validateForm(cleanAuthor, cleanContent);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const success = await onAddPost({
      author: cleanAuthor,
      topic,
      content: cleanContent,
    });

    if (success) {
      setAuthor("");
      setTopic("React");
      setContent("");
      setErrors({});
    }
  }

  return (
    <section className="post-form-card" aria-labelledby="create-post-title">
      <div className="form-heading">
        <span className="form-heading-icon" aria-hidden="true">✎</span>
        <div>
          <span className="eyebrow">GÓC CHIA SẺ</span>
          <h2 id="create-post-title">Tạo bài viết mới</h2>
          <p>Ý tưởng của bạn sẽ làm bảng tin thêm phong phú.</p>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="post-form" noValidate>
        <div className="form-group">
          <label htmlFor="author">Tên tác giả</label>
          <input
            id="author"
            type="text"
            placeholder="Nhập họ tên của bạn..."
            value={author}
            aria-invalid={Boolean(errors.author)}
            aria-describedby={errors.author ? "author-error" : undefined}
            onChange={(e) => {
              setAuthor(e.target.value);
              if (errors.author) setErrors((prev) => ({ ...prev, author: "" }));
            }}
          />
          {errors.author && <small id="author-error" className="error-text">{errors.author}</small>}
        </div>

        <div className="form-group">
          <label htmlFor="topic">Chủ đề</label>
          <select
            id="topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            disabled={sending}
          >
            <option value="React">React</option>
            <option value="JavaScript">JavaScript</option>
            <option value="UI/UX">UI/UX</option>
            <option value="Chia sẻ học tập">Chia sẻ học tập</option>
            <option value="Công nghệ">Công nghệ</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="content">
            Nội dung bài viết ({content.length}/{MAX_CONTENT_LENGTH})
          </label>
          <textarea
            id="content"
            rows="3"
            placeholder="Bạn đang nghĩ gì về buổi học hôm nay?"
            value={content}
            aria-invalid={Boolean(errors.content)}
            aria-describedby={errors.content ? "content-error" : "content-hint"}
            onChange={(e) => {
              setContent(e.target.value);
              if (errors.content) setErrors((prev) => ({ ...prev, content: "" }));
            }}
          />
          {errors.content ? (
            <small id="content-error" className="error-text">{errors.content}</small>
          ) : (
            <small id="content-hint" className="field-hint">
              Tối thiểu 5 ký tự · Tối đa {MAX_CONTENT_LENGTH} ký tự
            </small>
          )}
        </div>

        <button
          type="submit"
          className="button-primary submit-post"
          disabled={sending}
        >
          {sending ? "Đang gửi..." : "Đăng bài"} <span aria-hidden="true">↗</span>
        </button>
      </form>
    </section>
  );
}

export default CreatePostForm;
