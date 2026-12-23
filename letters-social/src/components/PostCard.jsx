import { useState } from "react";

function PostCard({ post, onLike, onDelete }) {
  console.log("Render PostCard:", post.id);
  const [expanded, setExpanded] = useState(false);
  const isLongPost = post.content.length > 120;

  return (
    <article className="post-card">
      <div className="post-meta">
        <div>
          <strong>{post.author}</strong>
          {post.topic && <span className="topic-badge">{post.topic}</span>}
        </div>
        <span>{post.time}</span>
      </div>
      <p>
        {expanded || !isLongPost
          ? post.content
          : `${post.content.slice(0, 120)}...`}
      </p>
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
        <button type="button" onClick={() => onLike(post.id)}>
          {post.liked ? "❤️ Đã thích" : "♡ Thích"} ({post.likes})
        </button>
        {onDelete && (
          <button
            type="button"
            className="delete-button"
            onClick={() => onDelete(post.id)}
          >
            Xóa
          </button>
        )}
      </div>
    </article>
  );
}

export default PostCard;
