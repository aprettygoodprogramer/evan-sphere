import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github.css";
import { formatDate } from "./formatDate";
import "./markdown.css";

const API_BASE_URL = import.meta.env.VITE_BLOG_URL || "https://localhost:3000";

interface Post {
  id: number;
  title: string;
  content: string;
  slug: string;
  created_at: string | null;
}

const PostPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/posts/${slug}`);
        if (!response.ok) throw new Error(`Post not found: ${response.status}`);
        const data: Post = await response.json();
        setPost(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch post");
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [slug]);

  if (!post) {
    return (
      <p className="column blog" role="status">
        {loading ? "Loading post…" : `Couldn't load this post (${error ?? "not found"}).`}
      </p>
    );
  }

  return (
    <article className="column blog">
      <header>
        <h1>{post.title}</h1>
        {post.created_at && (
          <time dateTime={post.created_at}>{formatDate(post.created_at)}</time>
        )}
      </header>
      <div className="markdown-body">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeHighlight]}
        >
          {post.content}
        </ReactMarkdown>
      </div>
    </article>
  );
};

export default PostPage;
