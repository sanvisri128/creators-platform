import { useState, useEffect } from "react";
import ConnectionTest from "../components/common/ConnectionTest";
import socket from "../socket";

export default function Home() {

  const [posts, setPosts] = useState([]);

  const [form, setForm] = useState({
    title: "",
    content: "",
    author: "",
  });

  // =========================================
  // FETCH POSTS + SOCKET LISTENER
  // =========================================

  useEffect(() => {

    const fetchPosts = async () => {

      try {

        const res = await fetch("/api/posts");

        const data = await res.json();

        console.log("Fetched Posts:", data);

        setPosts(data.posts || []);

      } catch (error) {

        console.error("Failed to fetch posts:", error);

      }

    };

    fetchPosts();

    // =========================================
    // SOCKET LISTENER
    // =========================================

    socket.on("new-post", (newPost) => {

      console.log("📢 New Post:", newPost);

      setPosts((prev) => [newPost, ...prev]);

    });

    // =========================================
    // CLEANUP
    // =========================================

    return () => {
      socket.off("new-post");
    };

  }, []);

  // =========================================
  // CREATE POST
  // =========================================

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await fetch("/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      console.log("Created Post:", data);

      // DO NOT setPosts here
      // Socket.IO handles realtime updates

      // Clear form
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

    <div
      style={{
        padding: "20px",
        fontFamily: "Arial",
      }}
    >

      <h1>Creator Platform</h1>

      <ConnectionTest />

      {/* =========================================
          CREATE POST FORM
      ========================================= */}

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={(e) =>
            setForm({
              ...form,
              title: e.target.value,
            })
          }
        />

        <br /><br />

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

        <br /><br />

        <input
          type="text"
          placeholder="Author"
          value={form.author}
          onChange={(e) =>
            setForm({
              ...form,
              author: e.target.value,
            })
          }
        />

        <br /><br />

        <button type="submit">
          Create Post
        </button>

      </form>

      <hr />

      {/* =========================================
          POSTS LIST
      ========================================= */}

      {posts.map((post) => (

        <div
          key={post._id}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "8px",
          }}
        >

          <h3>{post.title}</h3>

          <p>{post.content}</p>

          <small>
            By: {post.author}
          </small>

        </div>

      ))}

    </div>

  );

}