"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "../../supabase";

type Review = {
  title: string;
  artist: string;
  category: string;
  cover_url: string | null;
  score: number;
  content: string;
  author_name: string;
  created_at: string;
};

export default function ReviewPage() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <ReviewDetail />
    </Suspense>
  );
}

function ReviewDetail() {
  const { id } = useParams<{ id: string }>();
  const [review, setReview] = useState<Review | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadReview() {
      try {
        const supabase = createClient();

        const { data, error } = await supabase
          .from("reviews")
          .select("*")
          .eq("id", id)
          .maybeSingle();

        if (!error) setReview(data);
      } finally {
        setLoading(false);
      }
    }

    loadReview();
  }, [id]);

  if (loading) return <p className="p-10">Loading...</p>;

  if (!review) {
    return <p className="p-10">Review not found.</p>;
  }

  return (
    <main className="min-h-screen bg-[#f5f5f2] text-[#171717]">
      <header className="border-b border-black/15 px-6 py-6 md:px-12">
        <Link href="/" className="font-serif text-4xl font-black">
          December
        </Link>
        <span className="ml-3 text-[8px] tracking-widest text-[#777]">
          MUSIC JOURNAL
        </span>
      </header>

      <article className="mx-auto max-w-4xl px-6 py-12">

        <p className="text-xs tracking-widest mb-6">
          {review.category} REVIEW
        </p>

        <div className="grid gap-8 md:grid-cols-2">

          <div className="aspect-square bg-[#e5e5e0]">
            {review.cover_url && (
              <img
                src={review.cover_url}
                alt={review.title}
                className="h-full w-full object-cover"
              />
            )}
          </div>

          <div>
            <h1 className="text-4xl font-bold">
              {review.title}
            </h1>

            <p className="text-lg text-[#777] mt-3">
              {review.artist}
            </p>

            <div className="mt-8 text-5xl font-bold">
              {Number(review.score).toFixed(1)}
              <span className="text-lg text-[#888]"> / 10</span>
            </div>
          </div>

        </div>

        <div className="border-y border-black/15 my-10 py-6">
          <p className="text-xs text-[#888]">WRITTEN BY</p>
          <p className="font-bold mt-2">{review.author_name}</p>
          <p className="text-xs">EDITOR</p>

          <p className="text-sm text-[#888] mt-3">
            {new Date(review.created_at).toLocaleDateString("ko-KR")}
          </p>
        </div>

        <div className="whitespace-pre-wrap leading-relaxed">
          {review.content}
        </div>

      </article>
    </main>
  );
}