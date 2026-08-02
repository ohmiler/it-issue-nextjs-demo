import { IssueForm } from "@/components/IssueForm";
import { requireUser } from "@/lib/auth";

export default async function NewIssuePage() {

    await requireUser();

    return (
        <main className="mx-auto max-w-3xl px-6 py-8">
            <section className="rounded-lg border border-slate-200 bg-white p-6">
                <h1 className="text-2xl font-bold text-slate-950">
                    แจ้งปัญหาใหม่
                </h1>
                <p className="mt-2 text-sm text-slate-600">
                    กรอกข้อมูลปัญหาที่ต้องการให้ฝ่าย IT ตรวจสอบ
                </p>
                <IssueForm />
            </section>
        </main>
    )
}