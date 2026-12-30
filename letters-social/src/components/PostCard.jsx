import { useState } from "react";

function PostCard({ post, onLike, onDelete }) {
  console.log("Render PostCard:", post.id);
  const [expanded, setExpanded] = useState(false);
  const isLongPost = post.content.length > 120;
  const initials = post.author
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <article className="post-card">
      <div className="post-meta">
        <div className="post-author">
          <span className="author-avatar" aria-hidden="true">{initials}</span>
          <div className="author-details">
            <strong>{post.author}</strong>
            {post.topic && <span className="topic-badge">{post.topic}</span>}
          </div>
        </div>
        <time className="post-time">{post.time}</time>
      </div>
      <p className="post-content">
        {expanded || !isLongPost
          ? post.content
          : `${post.content.slice(0, 120)}...`}
      </p>
      {post.location && (
        <p className="post-location">
          <span aria-hidden="true">⌖</span> Có vị trí đính kèm
          {" · "}
          {post.location.lat.toFixed(5)}, {post.location.lng.toFixed(5)}
        </p>
      )}
      {isLongPost && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
        >
          {expanded ? "Thu gọn" : "Xem thêm"}
        </button>
      )}
      <div className="post-actions">
        <button
          type="button"
          className={`like-button ${post.liked ? "is-liked" : ""}`}
          onClick={() => onLike(post.id)}
          aria-pressed={Boolean(post.liked)}
          aria-label={`${post.liked ? "Bỏ thích" : "Thích"} bài viết của ${post.author}, ${post.likes} lượt thích`}
        >
          {post.liked ? "❤️ Đã thích" : "♡ Thích"} ({post.likes})
        </button>
        {onDelete && (
          <button
            type="button"
            className="delete-button"
            onClick={() => onDelete(post.id)}
            aria-label={`Xóa bài viết của ${post.author}`}
          >
            <span aria-hidden="true">⌫</span> Xóa
          </button>
        )}
      </div>
    </article>
  );
}

export default PostCard;
