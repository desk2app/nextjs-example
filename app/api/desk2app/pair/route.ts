import { desk2app } from '@/lib/desk2app';
import { getCurrentUser } from '@/lib/auth'; // your own auth

export async function POST() {
  const user = await getCurrentUser();
  if (!user) return new Response('Unauthorized', { status: 401 });

  const link = await desk2app().pairing.create({ userId: user.id, displayName: user.name });
  return Response.json(link); // { url, code, expiresAt }
}
