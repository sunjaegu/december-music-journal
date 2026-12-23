"use client";

import { useState, useEffect, type FormEvent } from "react";
import { createClient } from "../supabase";
import ReviewEditor from "./ReviewEditor";
import ReviewList from "./ReviewList";
import Link from "next/link";
export default function AdminPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkLogin() {
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (user) {
          const { data } = await supabase
            .from("editor_roles")
            .select("role")
            .eq("user_id", user.id)
            .maybeSingle();

          if (data) setRole(data.role);
        }
      } finally {
        setLoading(false);
      }
    }

    checkLogin();
  }, []);

  async function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const supabase = createClient();

      const { data, error } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        });

      if (error || !data.user) {
        setMessage("이메일 또는 비밀번호를 확인하세요.");
        return;
      }

      const { data: permission } = await supabase
        .from("editor_roles")
        .select("role")
        .eq("user_id", data.user.id)
        .maybeSingle();

      if (!permission) {
        await supabase.auth.signOut();
        setMessage("관리자 접근 권한이 없습니다.");
        return;
      }

      setRole(permission.role);
      setPassword("");
    } catch {
      setMessage("연결 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  }

  async function logout() {
    const supabase = createClient();
    const { error } = await supabase.auth.signOut();

    if (!error) {
      setRole("");
      setMessage("");
    } else {
      setMessage("로그아웃에 실패했습니다.");
    }
  }

  return (
    <main className="min-h-screen bg-[#f5f5f2] text-[#171717] flex items-center justify-center p-6">
      <div className="w-full max-w-sm">
       <h1 className="font-serif text-4xl font-bold">
  <Link href="/">December</Link>
</h1>

        <p className="text-xs tracking-widest mt-2 mb-10">
          EDITOR SYSTEM
        </p>

        {loading ? (
          <p>Loading...</p>
        ) : role ? (
          <div>
            <p className="text-xl font-bold">
              {role.toUpperCase()}
            </p>

            <ReviewEditor />
{role === "admin" && <ReviewList />}
            <button
              onClick={logout}
              className="mt-6 bg-black text-white px-6 py-3"
            >
              LOG OUT
            </button>
          </div>
        ) : (
          <form onSubmit={login} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border p-3"
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border p-3"
              required
            />

            <button className="w-full bg-black text-white p-3">
              LOG IN
            </button>
          </form>
        )}

        {message && (
          <p className="mt-4 text-sm text-red-600">
            {message}
          </p>
        )}
      </div>
    </main>
  );
}