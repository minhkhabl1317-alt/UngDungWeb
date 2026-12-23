import { useEffect, useState } from "react";
import Header from "./components/Header";
import CreatePostForm from "./components/CreatePostForm";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState("Tất cả");
  const [likedOnly, setLikedOnly] = useState(false);
  console.log("Render App");

  function handleAddPost(newPostData) {
    const now = new Date();
    const formattedTime = now.toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
    });
    const newPost = {
      id: Date.now(),
      author: newPostData.author,
      topic: newPostData.topic,
      time: formattedTime,
      content: newPostData.content,
      likes: 0,
      liked: false,
    };

    setPosts((prev) => [newPost, ...prev]);
  }

  function handleLike(id) {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== id) return post;
        return {
          ...post,
          liked: !post.liked,
          likes: post.likes + (post.liked ? -1 : 1),
        };
      })
    );
  }

  function handleDelete(id) {
    setPosts((prev) => prev.filter((post) => post.id !== id));
  }

  const filteredPosts = posts.filter(
    (post) =>
      (selectedTopic === "Tất cả" || post.topic === selectedTopic) &&
      (!likedOnly || post.liked)
  );

  function clearFilters() {
    setSelectedTopic("Tất cả");
    setLikedOnly(false);
  }

  const hasActiveFilters =
    selectedTopic !== "Tất cả" || likedOnly;

  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  return (
    <>
      <Header />
      <main className="page">
        <div className="main-actions">
          <button type="button" onClick={() => setShowForm((prev) => !prev)}>
            {showForm ? "Đóng biểu mẫu" : "Tạo bài viết"}
          </button>
          <button type="button" onClick={() => setShowFeed((prev) => !prev)}>
            {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
          </button>
        </div>
        {showForm && <CreatePostForm onAddPost={handleAddPost} />}
        {showFeed && (
          <>
            <div className="feed-controls">
              <label htmlFor="topic-filter">
                Chủ đề:
                <select
                  id="topic-filter"
                  value={selectedTopic}
                  onChange={(e) => setSelectedTopic(e.target.value)}
                >
                  <option value="Tất cả">Tất cả</option>
                  <option value="React">React</option>
                  <option value="JavaScript">JavaScript</option>
                  <option value="UI/UX">UI/UX</option>
                  <option value="Chia sẻ học tập">Chia sẻ học tập</option>
                </select>
              </label>
              <label className="liked-filter">
                <input
                  type="checkbox"
                  checked={likedOnly}
                  onChange={(e) => setLikedOnly(e.target.checked)}
                />
                Chỉ xem bài đã thích
              </label>
            </div>
            <p className="feed-count">
              Đang hiển thị {filteredPosts.length}/{posts.length} bài viết
            </p>
            {hasActiveFilters && (
              <button type="button" onClick={clearFilters}>
                Xóa bộ lọc
              </button>
            )}
            <NewsFeed
              posts={filteredPosts}
              onLike={handleLike}
              onDelete={handleDelete}
            />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}

export default App;
