"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { createClient } from "./supabase";

type Category = "ALBUM" | "EP" | "SINGLE";

type MusicItem = {
  title: string;
  artist: string;
  cover: string;
  href: string;
};

type Review = {
  id: string;
  title: string;
  artist: string;
  category: Category;
  cover_url: string | null;
};

const music: Record<Category, MusicItem[]> = {
  ALBUM: [
    {
      title: "ANTIHERO",
      artist: "식케이&Lil Moshpit",
      cover: "/Antihero.jpg",
      href: "/Review/ANTIHERO",
    },
  ],
  EP: [],
  SINGLE: [],
};

export default function Home() {
  const [category, setCategory] = useState<Category>("ALBUM");
  const [reviews, setReviews] = useState<Review[]>([]);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadReviews() {
      try {
        const supabase = createClient();

        const { data, error } = await supabase
          .from("reviews")
          .select("id, title, artist, category, cover_url")
          .order("created_at", { ascending: false });

        if (error) {
          setErrorMessage("리뷰를 불러오지 못했습니다.");
          return;
        }

        setReviews(data || []);
      } catch {
        setErrorMessage("연결 오류가 발생했습니다.");
      }
    }

    loadReviews();
  }, []);

  const items = [
    ...reviews
      .filter((review) => review.category === category)
      .map((review) => ({
        title: review.title,
        artist: review.artist,
        cover: review.cover_url || "",
        href: `/Review/${review.id}`,
      })),
    ...music[category],
  ];

  return (
    <main className="min-h-screen bg-[#f5f5f2] text-[#171717]">
      <header className="flex items-baseline border-b border-black/15 px-6 py-6 md:px-12">
        <h1 className="font-serif text-3xl font-black tracking-[-0.06em] md:text-4xl">
          December
        </h1>
        <span className="ml-3 text-[8px] font-medium tracking-[0.22em] text-[#777]">
          MUSIC JOURNAL
        </span>
      </header>
<footer className="fixed bottom-6 right-12">
  <Link
    href="/admin"
    className="text-xs text-[#888] hover:text-black"
  >
    EDITOR LOGIN
  </Link>
</footer>
      <nav className="flex gap-7 border-b border-black/15 px-6 py-5 md:px-12">
        {(["ALBUM", "EP", "SINGLE"] as Category[]).map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={`text-xs tracking-wider transition-colors ${
              category === item
                ? "font-bold text-black underline decoration-[#aaff00] decoration-4 underline-offset-8"
                : "text-[#888] hover:text-black"
            }`}
          >
            {item}
          </button>
        ))}
      </nav>

      {errorMessage && (
        <p className="px-6 py-4 text-sm text-red-600">
          {errorMessage}
        </p>
      )}

      <section className="mx-auto grid max-w-[1200px] grid-cols-3 gap-x-5 gap-y-9 px-6 py-10 sm:grid-cols-4 md:grid-cols-5 md:gap-x-8 md:gap-y-12 md:px-12">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group block"
          >
            <div className="aspect-square overflow-hidden bg-[#e5e5e0]">
              {item.cover && (
                <img
                  src={item.cover}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              )}
            </div>

            <div className="mt-2">
              <h2 className="truncate text-xs font-semibold">
                {item.title}
              </h2>
              <p className="mt-1 truncate text-[10px] text-[#888]">
                {item.artist}
              </p>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}