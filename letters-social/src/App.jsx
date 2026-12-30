import { useEffect, useState } from "react";
import Header from "./components/Header";
import CreatePostForm from "./components/CreatePostForm";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import ProfileModal from "./components/ProfileModal";
import MapView from "./components/MapView";
import { initialPosts } from "./data/posts";
import { getPosts, sendPost } from "./services/postService";

const topics = ["React", "JavaScript", "UI/UX", "Chia sẻ học tập", "Công nghệ"];
const defaultProfile = {
  name: "Nguyễn Minh Kha",
  role: "Sinh viên UDD",
  bio: "Đang học React và xây dựng cộng đồng chia sẻ kiến thức.",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=240&q=85",
};

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState("Tất cả");
  const [likedOnly, setLikedOnly] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [showMap, setShowMap] = useState(true);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [locationForPost, setLocationForPost] = useState(null);
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem("letters-social-profile");
      return saved ? { ...defaultProfile, ...JSON.parse(saved) } : defaultProfile;
    } catch {
      return defaultProfile;
    }
  });

  function saveProfile(nextProfile) {
    setProfile(nextProfile);
    localStorage.setItem("letters-social-profile", JSON.stringify(nextProfile));
    setProfileOpen(false);
  }

  useEffect(() => {
    const controller = new AbortController();

    async function loadPosts() {
      try {
        setLoading(true);
        setError("");
        const apiPosts = await getPosts(controller.signal);
        setPosts((current) => [
          ...current.filter((post) => !String(post.id).startsWith("api-")),
          ...apiPosts,
        ]);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadPosts();
    return () => controller.abort();
  }, []);

  async function handleAddPost(newPostData) {
    try {
      setSending(true);
      setSendError("");
      await sendPost(newPostData);

      const now = new Date();
      const formattedTime = now.toLocaleTimeString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
      });
      const newPost = {
        id: `local-${Date.now()}`,
        author: newPostData.author,
        topic: newPostData.topic,
        time: formattedTime,
        content: newPostData.content,
        location: locationForPost,
        likes: 0,
        liked: false,
        comments: [],
      };

      setPosts((prev) => [newPost, ...prev]);
      setShowForm(false);
      setShowFeed(true);
      setSelectedTopic("Tất cả");
      setLikedOnly(false);
      setLocationForPost(null);
      return true;
    } catch (err) {
      setSendError(err.message);
      return false;
    } finally {
      setSending(false);
    }
  }

  async function reloadPosts() {
    try {
      setLoading(true);
      setError("");
      const apiPosts = await getPosts();
      setPosts((current) => [
        ...current.filter((post) => !String(post.id).startsWith("api-")),
        ...apiPosts,
      ]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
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
  const topicCounts = topics.map((topic) => ({
    name: topic,
    count: posts.filter((post) => post.topic === topic).length,
  }));
  const likedCount = posts.filter((post) => post.liked).length;
  const totalLikes = posts.reduce((total, post) => total + post.likes, 0);
  const apiPostCount = posts.filter((post) =>
    String(post.id).startsWith("api-")
  ).length;
  const localPostCount = posts.filter((post) =>
    String(post.id).startsWith("local-")
  ).length;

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
      <Header profile={profile} onOpenProfile={() => setProfileOpen(true)} />
      {profileOpen && (
        <ProfileModal
          profile={profile}
          onClose={() => setProfileOpen(false)}
          onSave={saveProfile}
        />
      )}
      <main className="app-shell" id="trang-chu">
        <section className="welcome-banner">
          <div className="welcome-copy">
            <span className="eyebrow">BẢNG TIN LỚP HỌC</span>
            <h1>Chia sẻ điều bạn vừa học được.</h1>
            <p>
              Một góc nhỏ để lưu lại ý tưởng, hỏi đáp và cùng nhau tiến bộ mỗi
              ngày.
            </p>
            <button
              type="button"
              className="button-primary"
              onClick={() => setShowForm((prev) => !prev)}
              aria-expanded={showForm}
              aria-controls={showForm ? "create-post-form" : undefined}
            >
              <span aria-hidden="true">{showForm ? "−" : "+"}</span>
              {showForm ? "Đóng biểu mẫu" : "Tạo bài viết"}
            </button>
          </div>
          <div className="welcome-decoration" aria-hidden="true">
            <div className="decoration-orbit orbit-one" />
            <div className="decoration-orbit orbit-two" />
            <div className="decoration-note note-one">✦</div>
            <div className="decoration-note note-two">✎</div>
            <div className="decoration-center">L</div>
          </div>
          <div className="welcome-stats" aria-label="Thống kê bảng tin">
            <div className="welcome-stat">
              <span className="stat-icon" aria-hidden="true">▤</span>
              <span><strong>{posts.length}</strong><small>Bài viết</small></span>
            </div>
            <div className="welcome-stat">
              <span className="stat-icon heart-icon" aria-hidden="true">♡</span>
              <span><strong>{totalLikes}</strong><small>Lượt thích</small></span>
            </div>
            <div className="welcome-stat">
              <span className="stat-icon topic-icon" aria-hidden="true">⌘</span>
              <span><strong>{topics.length}</strong><small>Chủ đề</small></span>
            </div>
          </div>
        </section>

        <div className="dashboard-layout">
          <section className="feed-column" id="bang-tin" aria-label="Bảng tin">
            {showForm && (
              <div id="create-post-form">
                {sending && (
                  <p className="api-status api-loading" role="status">
                    Đang gửi bài viết...
                  </p>
                )}
                {sendError && (
                  <p className="api-status api-error" role="alert">
                    {sendError}
                  </p>
                )}
                <CreatePostForm
                  onAddPost={handleAddPost}
                  sending={sending}
                />
              </div>
            )}

            <div className="section-heading">
              <div>
                <span className="eyebrow">CẬP NHẬT MỚI NHẤT</span>
                <h2>Bảng tin lớp học</h2>
                <p>Những chia sẻ mới từ cộng đồng của bạn.</p>
              </div>
              <div className="section-actions">
                <button
                  type="button"
                  className="button-secondary feed-toggle"
                  onClick={() => setShowFeed((prev) => !prev)}
                  aria-expanded={showFeed}
                >
                  <span aria-hidden="true">{showFeed ? "◉" : "◎"}</span>
                  {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
                </button>
                <button
                  type="button"
                  className="button-secondary map-toggle"
                  onClick={() => setShowMap((prev) => !prev)}
                  aria-expanded={showMap}
                >
                  <span aria-hidden="true">⌖</span>
                  {showMap ? "Ẩn bản đồ" : "Hiện bản đồ"}
                </button>
              </div>
            </div>

            {showMap && (
              <section className="map-panel">
                <h2>Bản đồ cộng đồng Letters Social Mini</h2>
                <MapView onLocationChange={setSelectedLocation} />
                {selectedLocation ? (
                  <>
                    <p>
                      Đã chọn: {selectedLocation.lat.toFixed(5)},{" "}
                      {selectedLocation.lng.toFixed(5)}
                    </p>
                    <button
                      type="button"
                      className="button-primary location-button"
                      onClick={() => setLocationForPost(selectedLocation)}
                    >
                      Sử dụng vị trí này cho bài đăng
                    </button>
                    {locationForPost && (
                      <p className="location-attached" role="status">
                        Đã đính kèm vị trí vào bài đăng mới.
                      </p>
                    )}
                  </>
                ) : (
                  <p>Nhấn vào bản đồ để chọn vị trí.</p>
                )}
              </section>
            )}

            {showFeed ? (
              <>
                <div className="feed-toolbar">
                  <label className="topic-filter" htmlFor="topic-filter">
                    <span className="control-label">Chủ đề</span>
                    <select
                      id="topic-filter"
                      value={selectedTopic}
                      onChange={(e) => setSelectedTopic(e.target.value)}
                    >
                      <option value="Tất cả">Tất cả chủ đề</option>
                      {topics.map((topic) => (
                        <option key={topic} value={topic}>{topic}</option>
                      ))}
                    </select>
                  </label>
                  <label className="liked-filter">
                    <input
                      type="checkbox"
                      checked={likedOnly}
                      onChange={(e) => setLikedOnly(e.target.checked)}
                    />
                    <span className="custom-checkbox" aria-hidden="true">✓</span>
                    Chỉ xem bài đã thích
                  </label>
                  <div className="feed-toolbar-end">
                    <span className="feed-count">
                      <strong>{filteredPosts.length}</strong>/{posts.length} bài
                    </span>
                    {hasActiveFilters && (
                      <button
                        type="button"
                        className="text-button"
                        onClick={clearFilters}
                      >
                        Xóa lọc
                      </button>
                    )}
                  </div>
                </div>
                <div className="api-status-row">
                  <div className="api-post-counts">
                    {apiPostCount > 0 && <span>API: {apiPostCount}</span>}
                    {localPostCount > 0 && <span>Cục bộ: {localPostCount}</span>}
                  </div>
                  <button
                    type="button"
                    className="text-button reload-api-button"
                    onClick={reloadPosts}
                    disabled={loading}
                  >
                    {loading ? "Đang tải..." : "Tải lại từ API"}
                  </button>
                </div>
                {loading && (
                  <p className="api-status api-loading" role="status">
                    Đang tải bài viết từ API...
                  </p>
                )}
                {error && (
                  <p className="api-status api-error" role="alert">
                    {error}. Đang dùng dữ liệu mẫu.
                  </p>
                )}
                <NewsFeed
                  posts={filteredPosts}
                  onLike={handleLike}
                  onDelete={handleDelete}
                />
              </>
            ) : (
              <div className="feed-hidden-state">
                <span className="empty-icon" aria-hidden="true">◉</span>
                <h3>Bảng tin đang được thu gọn</h3>
                <p>Bật lại bảng tin để xem các bài viết mới nhất của lớp.</p>
                <button
                  type="button"
                  className="button-primary"
                  onClick={() => setShowFeed(true)}
                >
                  Hiện bảng tin
                </button>
              </div>
            )}
          </section>

          <aside className="sidebar" aria-label="Thông tin lớp học">
            <section className="sidebar-card community-card">
              <div className="sidebar-card-heading">
                <div>
                  <span className="eyebrow">CỘNG ĐỒNG</span>
                  <h2>Lớp Ứng dụng Web</h2>
                </div>
                <span className="online-dot" aria-label="Đang hoạt động" />
              </div>
              <div className="profile-summary">
                <img src={profile.avatar} alt="" />
                <div>
                  <strong>{profile.name}</strong>
                  <span>{profile.role}</span>
                </div>
              </div>
              <p className="sidebar-description">
                {profile.bio || "Cùng học React, chia sẻ tiến độ và truyền cảm hứng cho nhau."}
              </p>
              <div className="community-members">
                <div className="member-avatars" aria-hidden="true">
                  <span>MA</span><span>QB</span><span>HN</span><span>+2</span>
                </div>
                <span>{posts.length} bài chia sẻ trong lớp</span>
              </div>
              <div className="community-highlight">
                <span className="highlight-icon" aria-hidden="true">✦</span>
                <p><strong>{likedCount}</strong> bài viết bạn đã yêu thích</p>
              </div>
            </section>

            <section className="sidebar-card topics-card" id="chu-de">
              <div className="sidebar-section-heading">
                <div>
                  <span className="eyebrow">KHÁM PHÁ</span>
                  <h2>Chủ đề nổi bật</h2>
                </div>
                <span className="topic-total">{topics.length}</span>
              </div>
              <button
                type="button"
                className={`topic-link ${selectedTopic === "Tất cả" ? "is-active" : ""}`}
                onClick={() => setSelectedTopic("Tất cả")}
                aria-pressed={selectedTopic === "Tất cả"}
              >
                <span className="topic-dot topic-dot-all" />
                <span>Tất cả bài viết</span>
                <strong>{posts.length}</strong>
              </button>
              {topicCounts.map(({ name, count }, index) => (
                <button
                  type="button"
                  key={name}
                  className={`topic-link ${selectedTopic === name ? "is-active" : ""}`}
                  onClick={() => setSelectedTopic(name)}
                  aria-pressed={selectedTopic === name}
                >
                  <span className={`topic-dot topic-dot-${index + 1}`} />
                  <span>{name}</span>
                  <strong>{count}</strong>
                </button>
              ))}
            </section>

            <section className="sidebar-card tip-card">
              <span className="tip-icon" aria-hidden="true">✧</span>
              <span className="eyebrow">GỢI Ý NHỎ</span>
              <h2>Chia sẻ để cùng tiến bộ</h2>
              <p>
                Một câu hỏi thú vị hoặc mẹo nhỏ của bạn có thể giúp cả lớp học
                tốt hơn.
              </p>
              <button
                type="button"
                className="text-button"
                onClick={() => setShowForm(true)}
                aria-expanded={showForm}
                aria-controls={showForm ? "create-post-form" : undefined}
              >
                Chia sẻ ngay <span aria-hidden="true">→</span>
              </button>
            </section>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
