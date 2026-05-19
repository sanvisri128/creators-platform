import { useEffect } from "react";
import toast from "react-hot-toast";

import socket from "../services/socket";

function Dashboard() {

  useEffect(() => {

    // =========================================
    // CONNECT SOCKET
    // =========================================

    socket.connect();


    // =========================================
    // SOCKET CONNECTED
    // =========================================

    socket.on("connect", () => {
      console.log("✅ Socket connected");
    });


    // =========================================
    // SOCKET DISCONNECTED
    // =========================================

    socket.on("disconnect", () => {
      console.log("❌ Socket disconnected");
    });


    // =========================================
    // SOCKET AUTH ERROR
    // =========================================

    socket.on("connect_error", (error) => {
      console.error("Socket auth error:", error.message);
    });


    // =========================================
    // NEW POST EVENT
    // =========================================

    socket.on("newPost", (data) => {

      console.log("📢 New Post Event:", data);

      toast.success(data.message);

    });


    // =========================================
    // CLEANUP
    // =========================================

    return () => {

      socket.off("connect");
      socket.off("disconnect");
      socket.off("connect_error");
      socket.off("newPost");

      socket.disconnect();

    };

  }, []);


  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard</h1>

      <p>Real-time notifications are active 🚀</p>
    </div>
  );
}

export default Dashboard;