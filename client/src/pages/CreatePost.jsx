import { useState } from "react";
import axios from "../utils/axios";
import { useNavigate } from "react-router-dom";
import ImageUpload from "../components/ImageUpload";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const navigate = useNavigate();

  // Handle uploaded FormData from ImageUpload component
  const handleUpload = (formData) => {
    console.log("File inside FormData:", formData.get("image"));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("/posts", { title, content });

    navigate("/dashboard");
  };

  return (
    <div>
      <h2>Create Post</h2>

      {/* Image Upload Component */}
      <ImageUpload onUpload={handleUpload} />

      <form onSubmit={handleSubmit}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="title"
        />

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="content"
        />

        <button>Create</button>
      </form>
    </div>
  );
}