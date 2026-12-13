import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { formatDate } from "./formatDate";

const API_BASE_URL = import.meta.env.VITE_BLOG_URL || "http://localhost:3000";

interface Post {
  id: number;
  title: string;
  content: string;
  slug: string;
  created_at: string | null;
}

// First lines of a post without its headings or markdown symbols
const excerpt = (markdown: string) =>
  markdown
    .replace(/^#+ .*$/gm, "")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*_`>#]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .substring(0, 150)
    .replace(/[\s.,!?]*\s\S*$/, "");

const Posts = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/posts`);
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);
        const data: Post[] = await response.json();
        setPosts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch posts");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div className="column blog">
      <h1>Blog</h1>

      <div role="status">
        {loading && <p>Loading posts…</p>}
        {error && <p>Couldn't load the posts ({error}). Try reloading the page.</p>}
        {!loading && !error && posts.length === 0 && (
          <p>No posts yet. Check back soon.</p>
        )}
      </div>

      <ul className="blog-list">
        {posts.map((post) => (
          <li key={post.id}>
            <Link to={`/blog/${post.slug}`} className="entry">
              <h3>{post.title}</h3>
              {post.created_at && (
                <time dateTime={post.created_at}>{formatDate(post.created_at)}</time>
              )}
              <p>{excerpt(post.content)}…</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Posts;
