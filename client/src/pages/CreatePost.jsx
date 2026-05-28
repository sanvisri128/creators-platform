import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import ImageUpload from "../components/ImageUpload";
import { toast } from "react-toastify";

const CreatePost = () => {
  const navigate = useNavigate();

  // Form states
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // Upload states
  const [coverImageUrl, setCoverImageUrl] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  // Submit state
  const [submitting, setSubmitting] = useState(false);

  // Upload image to backend
  const handleUpload = async (formData) => {
    setUploading(true);
    setUploadError("");

    try {
      const response = await api.post("/api/upload", formData);

      // Cloudinary secure URL
      const imageUrl = response.data.url;

      // Save URL in state
      setCoverImageUrl(imageUrl);

      toast.success("Image uploaded successfully!");

      return imageUrl;
    } catch (error) {
      const message =
        error.response?.data?.message || "Image upload failed";

      setUploadError(message);

      toast.error(message);
    } finally {
      // Always stop loading
      setUploading(false);
    }
  };

  // Create post
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!title || !content) {
      toast.error("Title and content are required");
      return;
    }

    setSubmitting(true);

    try {
      const postData = {
        title,
        content,
        coverImage: coverImageUrl || null
      };

      await api.post("/api/posts", postData);

      toast.success("Post created successfully!");

      // Reset form
      setTitle("");
      setContent("");
      setCoverImageUrl(null);

      /*
        TODO:
        If user uploads another image before creating the post,
        previous Cloudinary uploads become orphaned.
        Future improvement:
        delete old image using public_id.
      */

      navigate("/dashboard");
    } catch (error) {
      const message =
        error.response?.data?.message || "Failed to create post";

      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Create Post</h2>

      <form onSubmit={handleSubmit}>
        {/* Title */}
        <div style={{ marginBottom: "15px" }}>
          <label>Title</label>

          <br />

          <input
            type="text"
            placeholder="Enter title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              width: "100%",
              padding: "10px"
            }}
          />
        </div>

        {/* Content */}
        <div style={{ marginBottom: "15px" }}>
          <label>Content</label>

          <br />

          <textarea
            placeholder="Write your content..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            style={{
              width: "100%",
              height: "120px",
              padding: "10px"
            }}
          />
        </div>

        {/* Upload Component */}
        <ImageUpload onUpload={handleUpload} />

        {/* Upload Loading */}
        {uploading && (
          <p style={{ color: "blue" }}>
            Uploading image, please wait...
          </p>
        )}

        {/* Upload Error */}
        {uploadError && (
          <p style={{ color: "red" }}>
            {uploadError}
          </p>
        )}

        {/* Uploaded Image */}
        {coverImageUrl && (
          <div style={{ marginTop: "15px" }}>
            <p>Uploaded Image:</p>

            <img
              src={coverImageUrl}
              alt="Uploaded cover"
              style={{
                width: "100%",
                maxHeight: "250px",
                objectFit: "cover",
                borderRadius: "10px"
              }}
            />
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={uploading || submitting}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            cursor: "pointer"
          }}
        >
          {submitting ? "Creating Post..." : "Create Post"}
        </button>
      </form>
    </div>
  );
};

export default CreatePost;