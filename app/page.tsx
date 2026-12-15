
"use client";

import { useState } from "react";
import Link from "next/link";

const music = {
  ALBUM: [
    { title: "Album Title 01", artist: "Artist Name", score: "9.0", cover: "https://placehold.co/600x600/242424/AAFF00?text=01" },
    { title: "Album Title 02", artist: "Artist Name", score: "8.5", cover: "https://placehold.co/600x600/353535/FFFFFF?text=02" },
    { title: "Album Title 03", artist: "Artist Name", score: "8.8", cover: "https://placehold.co/600x600/444444/AAFF00?text=03" },
    { title: "Album Title 04", artist: "Artist Name", score: "8.7", cover: "https://placehold.co/600x600/555555/FFFFFF?text=04" },
    { title: "ANTIHERO", artist: "식케이&Lil Moshpit", score: "5.7/10", cover: "/Antihero.jpg" },
  ],
  EP: [
    { title: "EP Title 01", artist: "Artist Name", score: "8.6", cover: "https://placehold.co/600x600/303030/AAFF00?text=EP1" },
    { title: "EP Title 02", artist: "Artist Name", score: "8.9", cover: "https://placehold.co/600x600/454545/FFFFFF?text=EP2" },
  ],
  SINGLE: [
    { title: "Single Title 01", artist: "Artist Name", score: "8.4", cover: "https://placehold.co/600x600/292929/AAFF00?text=S1" },
    { title: "Single Title 02", artist: "Artist Name", score: "9.1", cover: "https://placehold.co/600x600/505050/FFFFFF?text=S2" },
    { title: "Single Title 03", artist: "Artist Name", score: "8.7", cover: "https://placehold.co/600x600/626262/AAFF00?text=S3" },
  ],
};

type Category = keyof typeof music;

export default function Home() {
  const [category, setCategory] = useState<Category>("ALBUM");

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

      <section className="mx-auto grid max-w-[1200px] grid-cols-3 gap-x-5 gap-y-9 px-6 py-10 sm:grid-cols-4 md:grid-cols-5 md:gap-x-8 md:gap-y-12 md:px-12">
        {music[category].map((item, index) => {
          const content = (
            <>
              <div className="aspect-square overflow-hidden bg-[#e5e5e0]">
                <img
                  src={item.cover}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="mt-2">
                <h2 className="truncate text-xs font-semibold">
                  {item.title}
                </h2>
                <p className="mt-1 truncate text-[10px] text-[#888]">
                  {item.artist}
                </p>
              </div>
            </>
          );

          return item.title === "ANTIHERO" ? (
            <Link
              key={index}
              href="/Review/ANTIHERO"
              className="group block"
            >
              {content}
            </Link>
          ) : (
            <div key={index} className="group block">
              {content}
            </div>
          );
        })}
      </section>
    </main>
  );
}
