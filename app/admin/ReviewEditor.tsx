"use client";

import { useState, type FormEvent } from "react";
import { createClient } from "../supabase";

export default function ReviewEditor() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function publish(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const fields = new FormData(form);

    setLoading(true);
    setMessage("");

    try {
      const supabase = createClient();

      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        setMessage("다시 로그인해 주세요.");
        return;
      }

      const { error } = await supabase
        .from("reviews")
        .insert({
          title: String(fields.get("title")).trim(),
          artist: String(fields.get("artist")).trim(),
          category: fields.get("category"),
          cover_url: fields.get("cover_url") || null,
          score: Number(fields.get("score")),
          author_name: String(fields.get("author_name")).trim(),
          content: String(fields.get("content")).trim(),
          author_id: user.id,
        });

      if (error) {
        setMessage("등록 실패: " + error.message);
        return;
      }

      setMessage("리뷰가 등록되었습니다.");
      form.reset();
    } catch {
      setMessage("연결 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={publish} className="space-y-4 mt-8">

      <h2 className="font-bold text-xl">NEW REVIEW</h2>

      <select name="category" className="w-full border p-3">
        <option value="ALBUM">ALBUM</option>
        <option value="EP">EP</option>
        <option value="SINGLE">SINGLE</option>
      </select>

      <input name="title" placeholder="Title"
        className="w-full border p-3" required />

      <input name="artist" placeholder="Artist"
        className="w-full border p-3" required />

      <input name="cover_url" type="url" placeholder="Cover Image URL"
        className="w-full border p-3" />

      <input name="score" type="number" min="0" max="10" step="0.1"
        placeholder="Score (0–10)"
        className="w-full border p-3" required />

      <input name="author_name" placeholder="Written by"
        className="w-full border p-3" required />

      <textarea name="content" placeholder="Write your review..."
        rows={12} className="w-full border p-3" required />

      <button type="submit" disabled={loading}
        className="w-full bg-black text-white p-3">
        {loading ? "PUBLISHING..." : "PUBLISH"}
      </button>

      <p className="text-sm">{message}</p>
    </form>
  );
}