import { IssueList } from "@/components/IssueList";
import { requireAdmin } from "@/lib/auth";
import { getIssues } from "@/lib/issues";
 
export default async function AdminIssuesPage() {
  await requireAdmin();
  const issues = await getIssues();
 
  return (
    <main className="mx-auto max-w-5xl px-6 py-8">
      <h1 className="text-2xl font-bold">Admin Issues</h1>
      <p className="mt-2 text-sm text-slate-600">
        ดู Issue ทั้งหมดและอัปเดตสถานะ
      </p>
 
      <div className="mt-6">
        <IssueList issues={issues} canManage />
      </div>
    </main>
  );
}