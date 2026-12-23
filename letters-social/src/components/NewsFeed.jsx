import { useEffect } from "react";
import PostCard from "./PostCard";

function NewsFeed({ posts, onLike, onDelete }) {
  console.log("Render NewsFeed");

  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);

  if (posts.length === 0) {
    return (
      <section className="empty-feed" role="status">
        <span className="empty-icon" aria-hidden="true">✧</span>
        <h3>Chưa có bài viết nào</h3>
        <p>Hãy thử chọn chủ đề khác hoặc đăng bài chia sẻ đầu tiên nhé!</p>
      </section>
    );
  }

  return (
    <section className="feed" aria-label="Danh sách bài viết">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onLike={onLike}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}

export default NewsFeed;
