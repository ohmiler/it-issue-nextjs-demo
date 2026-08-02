import { notFound } from "next/navigation"
import { getIssueById } from "@/lib/issues";
import { requireUser } from "@/lib/auth";

type IssueDetailPageProps = {
    params: Promise<{
        id: string;
    }>
}

export default async function IssueDetailPage({
    params,
}: IssueDetailPageProps) {
    await requireUser();    
    const { id } = await params;
    const issue = await getIssueById(id);

    if (!issue) {
        notFound();
    }

    return (
        <main className="mx-auto max-w-3xl px-6 py-8">
            <h1 className="text-2xl font-bold text-slate-950">{issue.title}</h1>
            <p className="mt-2 text-slate-600">{issue.description}</p>

            <dl className="mt-6 grid gap-4 rounded-lg border border-slate-200 bg-white p-6">
                <div>
                    <dt className="text-sm font-semibold text-slate-500">ผู้แจ้ง</dt>
                    <dd className="mt-1 text-slate-950">{issue.reporterName}</dd>
                </div>
                <div>
                    <dt className="text-sm font-semibold text-slate-500">อีเมล</dt>
                    <dd className="mt-1 text-slate-950">{issue.reporterEmail}</dd>
                </div>
                <div>
                    <dt className="text-sm font-semibold text-slate-500">สถานะ</dt>
                    <dd className="mt-1 text-slate-950">{issue.status}</dd>
                </div>
            </dl>
        </main>
    )
}