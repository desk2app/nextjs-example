import { desk2app } from '@/lib/desk2app';

export async function POST(req: Request) {
  const order = await req.json(); // save it in your database first

  await desk2app().notifications.send({
    userId: order.ownerId,
    title: `New order #${order.id}`,
    body: `€${order.total} from ${order.customer}`,
    deepLink: `/orders/${order.id}`,
    dedupeKey: `order-${order.id}`,
  });
  return Response.json({ ok: true });
}
