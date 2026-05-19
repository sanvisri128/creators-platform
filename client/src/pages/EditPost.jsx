import { useEffect, useState } from "react";
import axios from "../utils/axios";
import { useParams, useNavigate } from "react-router-dom";

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    const load = async () => {
      const res = await axios.get(`/posts/${id}`);
      setTitle(res.data.title);
      setContent(res.data.content);
    };

    load();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    await axios.put(`/posts/${id}`, { title, content });

    navigate("/dashboard");
  };

  return (
    <form onSubmit={handleUpdate}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <textarea value={content} onChange={(e) => setContent(e.target.value)} />
      <button>Update</button>
    </form>
  );
}