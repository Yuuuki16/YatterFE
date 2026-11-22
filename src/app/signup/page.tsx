"use client"

import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import {FormEvent , useState} from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/auth/AuthProvider";
import Link from "next/link";

export default function Page() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const { register } = useAuth();
    const router = useRouter();

    // username / password は useState で持つ
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault(); // ページリロードを防ぐ

        try {
            await register(username, password);
            router.push("/");
          } catch {
            // エラー表示
          }
      };
  
    return (
      <div className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-sm flex-col justify-center px-4">
        <h1 className="mb-6 text-center text-2xl font-bold text-gray-900">
          新規登録
        </h1>
        <form
          className="flex flex-col gap-4"
          onSubmit={
            handleSubmit
            // e.preventDefault();
            // 送信処理は次のステップで書く
            }
        >
          <label className="flex flex-col gap-1 text-sm text-gray-700">
            ユーザー名
            <Input
              type="text"
              name="username"
              value={username}
              placeholder="john"
              onChange={(e)=>setUsername(e.target.value)}
              autoComplete="username"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm text-gray-700">
            パスワード
            <Input
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="password"
              autoComplete="current-password"
            />
          </label>
          <Button type="submit" className="w-full">
            新規登録
          </Button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-600">
          アカウントがある場合は{" "}
          <Link href="/login" className="text-blue-500 hover:underline">
            ログイン
          </Link>
        </p>
      </div>
    );
  }