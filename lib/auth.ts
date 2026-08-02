import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

type UserRole = "USER" | "ADMIN";
 
export async function getCurrentUser() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
 
  if (error || !data.user) {
    return null;
  }
 
  return data.user;
}
 
export async function requireUser() {
  const user = await getCurrentUser();
 
  if (!user) {
    redirect("/login");
  }
 
  return user;
}

export async function getCurrentUserRole(
  userId: string,
): Promise<UserRole | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .maybeSingle();
 
  if (error) {
    console.error("Failed to read user role:", error.message);
    return null;
  }
 
  if (data?.role === "USER" || data?.role === "ADMIN") {
    return data.role;
  }
 
  return null;
}
 
export async function requireAdmin() {
  const user = await requireUser();
  const role = await getCurrentUserRole(user.id);
 
  if (role !== "ADMIN") {
    redirect("/issues");
  }
 
  return user;
}