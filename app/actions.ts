"use server";
 
import type { NewIssueInput, IssueStatus } from "@/types/issue";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createIssue, updateIssueStatus } from "@/lib/issues";
import { createClient } from "@/lib/supabase/server";
import { requireUser, requireAdmin } from "@/lib/auth";
 
function parseIssueInput(formData: FormData): NewIssueInput {
  return {
    reporterName: String(formData.get("reporterName") ?? "").trim(),
    reporterEmail: String(formData.get("reporterEmail") ?? "").trim(),
    title: String(formData.get("title") ?? "").trim(),
    description: String(formData.get("description") ?? "").trim(),
  };
}

function validateIssueInput(input: NewIssueInput): string[] {
  const errors: string[] = [];
 
  if (input.reporterName.length < 2) {
    errors.push("กรุณากรอกชื่อผู้แจ้ง");
  }
 
  if (!input.reporterEmail.includes("@")) {
    errors.push("กรุณากรอกอีเมลให้ถูกต้อง");
  }
 
  if (input.title.length < 5) {
    errors.push("หัวข้อปัญหาต้องมีอย่างน้อย 5 ตัวอักษร");
  }
 
  if (input.description.length < 10) {
    errors.push("รายละเอียดปัญหาต้องมีอย่างน้อย 10 ตัวอักษร");
  }
 
  return errors;
}

export async function createIssueAction(formData: FormData) {
  const user = await requireUser();

  const input = parseIssueInput(formData);
  const errors = validateIssueInput(input);
 
  if (errors.length > 0) {
    throw new Error(errors.join(", "));
  }
 
  await createIssue(input, user.id);
 
  revalidatePath("/issues");
  redirect("/issues");
}

const allowedStatuses: IssueStatus[] = ["OPEN", "IN_PROGRESS", "DONE"];
 
export async function updateIssueStatusAction(
  formData: FormData,
): Promise<void> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "").trim();
  const status = String(formData.get("status") ?? "").trim();
 
  if (!id || !allowedStatuses.includes(status as IssueStatus)) {
    throw new Error("Invalid update request");
  }
 
  await updateIssueStatus(id, status as IssueStatus);
  revalidatePath("/admin/issues");
}

export async function signInAction(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    redirect("/login?error=invalid-credentials");
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    console.error("Login failed:", error.message);
    redirect("/login?error=invalid-credentials");
  }

  revalidatePath("/", "layout");
  redirect("/issues");
}

export async function signOutAction() {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut();
 
  if (error) {
    redirect("/issues?error=logout-failed");
  }
 
  revalidatePath("/", "layout");
  redirect("/login");
}