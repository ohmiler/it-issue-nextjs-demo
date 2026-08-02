import { LoginForm } from "@/components/LoginForm";

type LoginPageProps = {
    searchParams: Promise<{ error?: string }>
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { error } = await searchParams;
 
  return (
    <main className="mx-auto max-w-md px-6 py-12">
      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <h1 className="text-2xl font-bold text-slate-950">เข้าสู่ระบบ</h1>
        <p className="mt-2 text-sm text-slate-600">
          ใช้บัญชีที่เตรียมไว้เพื่อแจ้งและติดตามปัญหา
        </p>
 
        <LoginForm showError={error === "invalid-credentials"} />
      </section>
    </main>
  );
}