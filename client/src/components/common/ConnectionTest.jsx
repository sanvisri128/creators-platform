import { useEffect } from "react";
import { io } from "socket.io-client";

export default function ConnectionTest() {

  useEffect(() => {

    const token = localStorage.getItem("token");

    const socket = io("http://localhost:5000", {
      auth: {
        token,
      },
    });

    socket.on("connect", () => {
      console.log("✅ Connected:", socket.id);
    });

    socket.on("connect_error", (err) => {
      console.log("❌ Socket Error:", err.message);
    });

    return () => {
      socket.disconnect();
    };

  }, []);

  return <div>Socket Connected</div>;
}