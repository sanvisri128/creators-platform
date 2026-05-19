import { useEffect, useState } from "react";

const ImageUpload = ({ onUpload }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [error, setError] = useState("");

  // Handle file selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      setError("Only image files are allowed");
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5MB");
      return;
    }

    setError("");
    setSelectedFile(file);

    // Create preview URL
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
  };

  // Upload image
  const handleUploadClick = () => {
    if (!selectedFile) {
      setError("Please select an image");
      return;
    }

    const formData = new FormData();

    // IMPORTANT:
    // "image" must match upload.single("image") in backend
    formData.append("image", selectedFile);

    onUpload(formData);
  };

  // Cleanup preview URL
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  return (
    <div>
      <h3>Upload Cover Image</h3>

      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
      />

      {/* Error */}
      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
      )}

      {/* Preview */}
      {previewUrl && (
        <div style={{ marginTop: "10px" }}>
          <img
            src={previewUrl}
            alt="Preview"
            style={{
              width: "100%",
              maxHeight: "250px",
              objectFit: "cover",
              borderRadius: "10px"
            }}
          />
        </div>
      )}

      {/* Upload Button */}
      <button
        type="button"
        onClick={handleUploadClick}
        style={{ marginTop: "10px" }}
      >
        Upload Image
      </button>
    </div>
  );
};

export default ImageUpload;