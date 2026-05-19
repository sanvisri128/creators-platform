import { useEffect, useState } from "react";
import api from "../services/api";

const Dashboard = () => {
  const [posts, setPosts] = useState([]);

  // Fetch posts
  const fetchPosts = async () => {
    try {
      const response = await api.get("/api/posts");

      setPosts(response.data);
    } catch (error) {
      console.error("Failed to fetch posts:", error);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard</h1>

      {posts.length === 0 ? (
        <p>No posts available</p>
      ) : (
        posts.map((post) => (
          <div
            key={post._id}
            style={{
              border: "1px solid #ccc",
              padding: "16px",
              marginBottom: "20px",
              borderRadius: "10px"
            }}
          >
            {/* Cover Image */}
            {post.coverImage && (
              <img
                src={post.coverImage}
                alt={`Cover image for ${post.title}`}
                style={{
                  width: "100%",
                  maxHeight: "250px",
                  objectFit: "cover",
                  borderRadius: "10px",
                  marginBottom: "10px"
                }}
              />
            )}

            {/* Title */}
            <h2>{post.title}</h2>

            {/* Content */}
            <p>{post.content}</p>

            {/* Author */}
            <small>
              By: {post.author?.name || "Unknown User"}
            </small>
          </div>
        ))
      )}
    </div>
  );
};

export default Dashboard;