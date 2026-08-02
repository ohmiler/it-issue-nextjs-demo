"use client";
 
import { useEffect } from "react";
import { signInAction } from "@/app/actions";
 
type LoginFormProps = {
  showError: boolean;
};
 
export function LoginForm({ showError }: LoginFormProps) {
  useEffect(() => {
    if (showError) {
      window.history.replaceState(null, "", "/login");
    }
  }, [showError]);
 
  return (
    <>
      {showError && (
        <p className="mt-4 text-sm font-medium text-red-700">
          อีเมลหรือรหัสผ่านไม่ถูกต้อง
        </p>
      )}
 
      <form action={signInAction} className="mt-6 grid gap-4">
        <label className="grid gap-2 text-sm font-semibold text-slate-800">
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            className="rounded-md border border-slate-300 px-3 py-2"
          />
        </label>
 
        <label className="grid gap-2 text-sm font-semibold text-slate-800">
          Password
          <input
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className="rounded-md border border-slate-300 px-3 py-2"
          />
        </label>
 
        <button className="rounded-md bg-teal-700 px-4 py-3 text-sm font-bold text-white">
          เข้าสู่ระบบ
        </button>
      </form>
    </>
  );
}