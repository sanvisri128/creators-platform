import { useState, useEffect } from 'react';

const ImageUpload = ({ onUpload }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [error, setError] = useState('');

  // Validate file type and size
  const validateFile = (file) => {
    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/gif',
    ];

    // Check file type
    if (!allowedTypes.includes(file.type)) {
      return 'Please select a valid image file (JPEG, PNG, WEBP, GIF)';
    }

    // Check file size (5MB)
    const maxSize = 5 * 1024 * 1024;

    if (file.size > maxSize) {
      const fileSizeMB = (file.size / (1024 * 1024)).toFixed(2);

      return `File size is too large (${fileSizeMB} MB). Maximum allowed size is 5 MB`;
    }

    return null;
  };

  // Handle file selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) {
      return;
    }

    // Validate file
    const validationError = validateFile(file);

    if (validationError) {
      setError(validationError);
      setSelectedFile(null);

      // Remove preview if validation fails
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        setPreviewUrl(null);
      }

      return;
    }

    // Clear previous error
    setError('');

    // Revoke old preview URL before creating new one
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    // Create new preview URL
    const newPreviewUrl = URL.createObjectURL(file);

    setSelectedFile(file);
    setPreviewUrl(newPreviewUrl);
  };

  // Cleanup blob URLs
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedFile) {
      setError('Please select an image first');
      return;
    }

    // Create FormData
    const formData = new FormData();

    // 'image' must match upload.single('image') in backend
    formData.append('image', selectedFile);

    // Send FormData to parent component
    if (onUpload) {
      onUpload(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={handleFileChange}
        />
      </div>

      {/* Error Message */}
      {error && (
        <p style={{ color: 'red', marginTop: '10px' }}>
          {error}
        </p>
      )}

      {/* Image Preview */}
      {previewUrl && (
        <div style={{ marginTop: '20px' }}>
          <p>Preview:</p>

          <img
            src={previewUrl}
            alt="Selected preview"
            style={{
              width: '200px',
              height: '200px',
              objectFit: 'cover',
              borderRadius: '8px',
              border: '1px solid #ccc',
            }}
          />
        </div>
      )}

      {/* Upload Button */}
      <button
        type="submit"
        disabled={!selectedFile || !!error}
        style={{
          marginTop: '20px',
          padding: '10px 16px',
          cursor: !selectedFile || !!error ? 'not-allowed' : 'pointer',
        }}
      >
        Upload
      </button>
    </form>
  );
};

export default ImageUpload;