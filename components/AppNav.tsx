import Link from "next/link";
import { signOutAction } from "@/app/actions";
import { getCurrentUser, getCurrentUserRole } from "@/lib/auth";

export async function AppNav() {
    const user = await getCurrentUser();
    const role = user ? await getCurrentUserRole(user.id) : null;

    return (
        <nav className="flex items-center justify-between border-b px-6 py-3">
            <Link href="/issues" className="font-bold">
                Issue Tracker
            </Link>

            <div className="flex items-center gap-4 text-sm">
                {user ? (
                    <>
                        {role === "ADMIN" && (
                            <Link href="/admin/issues" className="font-semibold">
                                Admin
                            </Link>
                        )}
                        <Link href="/issues/new" className="font-semibold">
                            New Issue
                        </Link>
                        <span>{user.email}</span>
                        <form action={signOutAction}>
                            <button className="font-semibold text-teal-700">
                                Logout
                            </button>
                        </form>
                    </>
                ) : (
                    <Link href="/login" className="font-semibold text-teal-700">
                        Login
                    </Link>
                )}
            </div>
        </nav>
    );
}