import { desk2app } from '@/lib/desk2app';

export async function POST(req: Request) {
  const { quoteId, ownerId } = await req.json();

  const approval = await desk2app().approvals.request({
    userId: ownerId,
    title: `Send quote ${quoteId}?`,
    body: '€1,250 excl. VAT to Acme BV',
    deepLink: `/quotes/${quoteId}`,
  });
  // Save approval.id with the quote. The decision arrives at your webhook.
  return Response.json({ approvalId: approval.id, status: approval.status });
}
