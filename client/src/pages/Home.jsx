import { useState, useEffect } from "react";
import ConnectionTest from "../components/common/ConnectionTest";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({
    title: "",
    content: "",
    author: "",
  });

  // Fetch posts
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch("/api/posts");
        const data = await res.json();

        console.log("API Response:", data);

        // Ensure posts is always an array
        setPosts(data.posts || []);
      } catch (error) {
        console.error("Failed to fetch posts:", error);
      }
    };

    fetchPosts();
  }, []);

  // Submit post
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await fetch("/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      setForm({
        title: "",
        content: "",
        author: "",
      });
    } catch (error) {
      console.error("Failed to submit post:", error);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Creator Platform</h1>

      <ConnectionTest />

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) =>
            setForm({
              ...form,
              title: e.target.value,
            })
          }
        />

        <br />

        <textarea
          placeholder="Content"
          value={form.content}
          onChange={(e) =>
            setForm({
              ...form,
              content: e.target.value,
            })
          }
        />

        <br />

        <input
          placeholder="Author"
          value={form.author}
          onChange={(e) =>
            setForm({
              ...form,
              author: e.target.value,
            })
          }
        />

        <br />

        <button type="submit">
          Create Post
        </button>
      </form>

      <hr />

      {/* Safe rendering */}
      {Array.isArray(posts) &&
        posts.map((post) => (
          <div key={post._id}>
            <h3>{post.title}</h3>
            <p>{post.content}</p>
            <small>{post.author}</small>
          </div>
        ))}
    </div>
  );
}