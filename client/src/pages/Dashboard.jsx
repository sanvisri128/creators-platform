import { useEffect, useState } from "react";
import axios from "../utils/axios";
import { useNavigate } from "react-router-dom";
import socket from "../services/socket";

export default function Dashboard() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const navigate = useNavigate();

  // Fetch posts
  const fetchPosts = async (p = 1) => {
    const res = await axios.get(`/posts?page=${p}&limit=5`);

    setPosts(res.data.posts);
    setPage(res.data.currentPage);
    setTotalPages(res.data.totalPages);
  };

  // Load posts when component mounts
  useEffect(() => {
    const loadPosts = async () => {
      await fetchPosts(1);
    };

    loadPosts();
  }, []);

  // Socket.io connection
  useEffect(() => {
    // Connect socket
    socket.connect();

    // Connection success
    socket.on("connect", () => {
      console.log("🔌 Socket connected:", socket.id);
    });

    // Disconnect event
    socket.on("disconnect", (reason) => {
      console.log("❌ Socket disconnected:", reason);
    });

    // Connection error
    socket.on("connect_error", (error) => {
      console.error("Socket connection error:", error.message);
    });

    // Cleanup function
    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("connect_error");

      socket.disconnect();
    };
  }, []);

  // Delete post
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this post?")) return;

    await axios.delete(`/posts/${id}`);
    setPosts(posts.filter((p) => p._id !== id));
  };

  // Navigate to edit page
  const handleEdit = (id) => {
    navigate(`/edit/${id}`);
  };

  return (
    <div>
      <h2>Dashboard</h2>

      <button onClick={() => navigate("/create")}>
        Create Post
      </button>

      {posts.map((post) => (
        <div
          key={post._id}
          style={{
            border: "1px solid gray",
            margin: 10,
            padding: 10,
          }}
        >
          <h3>{post.title}</h3>
          <p>{post.content}</p>

          <button onClick={() => handleEdit(post._id)}>
            Edit
          </button>

          <button onClick={() => handleDelete(post._id)}>
            Delete
          </button>
        </div>
      ))}

      <div style={{ marginTop: 20 }}>
        <button
          disabled={page === 1}
          onClick={() => fetchPosts(page - 1)}
        >
          Prev
        </button>

        <span>
          {" "}
          Page {page} of {totalPages}{" "}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => fetchPosts(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}