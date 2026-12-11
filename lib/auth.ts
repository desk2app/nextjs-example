// Replace this with your own auth (NextAuth, Clerk, Supabase Auth, a session cookie...).
// desk2app only needs a stable id for the logged-in user.
export async function getCurrentUser(): Promise<{ id: string; name: string } | null> {
  return { id: 'demo-user', name: 'Demo user' };
}
