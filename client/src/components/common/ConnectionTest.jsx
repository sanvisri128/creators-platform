import { useState } from "react";

export default function ConnectionTest() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const testConnection = async () => {
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/health");
      const data = await res.json();

      setMessage(`✅ Success: ${data.message}`);
    } catch (error) {
      setMessage(`❌ Failed to connect to server: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", marginTop: "20px" }}>
      <h2>Backend Connection Test</h2>

      <button onClick={testConnection} disabled={loading}>
        {loading ? "Testing..." : "Test Connection"}
      </button>

      {message && <p style={{ marginTop: "10px" }}>{message}</p>}
    </div>
  );
}