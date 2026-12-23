"use client";

import { useEffect, useState } from "react";
import { createClient } from "../supabase";

type Review = {
  id: string;
  title: string;
  artist: string;
};

export default function ReviewList() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [message, setMessage] = useState("");

  async function loadReviews() {
    const supabase = createClient();

    const { data, error } = await supabase
      .from("reviews")
      .select("id, title, artist")
      .order("created_at", { ascending: false });

    if (error) {
      setMessage("리뷰를 불러오지 못했습니다.");
      return;
    }

    setReviews(data || []);
  }

  useEffect(() => {
    loadReviews();
  }, []);

  async function deleteReview(id: string) {
    if (!window.confirm("이 리뷰를 영구적으로 삭제하시겠습니까?")) {
      return;
    }

    const supabase = createClient();

    const { data, error } = await supabase
      .from("reviews")
      .delete()
      .eq("id", id)
      .select("id")
      .maybeSingle();

    if (error || !data) {
      setMessage("삭제에 실패했습니다.");
      return;
    }

    setReviews((previous) =>
      previous.filter((review) => review.id !== id)
    );

    setMessage("리뷰를 삭제했습니다.");
  }

  return (
    <section className="mt-10 border-t pt-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-bold text-xl">REVIEWS</h2>

        <button onClick={loadReviews} className="text-xs">
          REFRESH
        </button>
      </div>

      {reviews.map((review) => (
        <div
          key={review.id}
          className="flex items-center justify-between border-b py-4"
        >
          <div>
            <p className="font-bold">{review.title}</p>
            <p className="text-xs text-[#888]">{review.artist}</p>
          </div>

          <button
            onClick={() => deleteReview(review.id)}
            className="text-xs text-red-600"
          >
            DELETE
          </button>
        </div>
      ))}

      <p className="mt-3 text-sm">{message}</p>
    </section>
  );
}