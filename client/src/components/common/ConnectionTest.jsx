import { useEffect } from "react";
import socket from "../../services/socket";

export default function ConnectionTest() {
  useEffect(() => {
    // Connect socket
    socket.connect();

    // Connected
    socket.on("connect", () => {
      console.log("🔌 Socket connected:", socket.id);
    });

    // Disconnected
    socket.on("disconnect", (reason) => {
      console.log("❌ Socket disconnected:", reason);
    });

    // Errors
    socket.on("connect_error", (error) => {
      console.error("Socket connection error:", error.message);
    });

    // Cleanup
    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("connect_error");

      socket.disconnect();
    };
  }, []);

  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "20px",
        marginBottom: "20px",
      }}
    >
      <h2>Backend Connection Test</h2>

      <button
        onClick={() => {
          console.log("Socket ID:", socket.id);
        }}
      >
        Test Connection
      </button>
    </div>
  );
}