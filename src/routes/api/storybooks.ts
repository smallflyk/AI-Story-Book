import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';

import { getAuth } from '@/core/auth';
import * as storybooks from '@/modules/storybooks/service';
import { respData, respErr } from '@/lib/resp';

const createSchema = z.object({
  idea: z.string().trim().min(8).max(600),
  childName: z.string().trim().max(40).optional(),
  ageRange: z.enum(['3-5', '6-8', '9-12']),
  style: z.enum(['watercolor', 'paper-cut', 'cartoon', 'bedtime']),
  language: z.enum(['en', 'zh']),
});

async function GET({ request }: { request: Request }) {
  const session = await getAuth().api.getSession({ headers: request.headers });
  if (!session?.user) return respErr('Unauthorized');
  return respData(await storybooks.list(session.user.id));
}

async function POST({ request }: { request: Request }) {
  const session = await getAuth().api.getSession({ headers: request.headers });
  if (!session?.user) return respErr('Unauthorized');
  const parsed = createSchema.safeParse(await request.json());
  if (!parsed.success)
    return respErr(parsed.error.issues[0]?.message || 'Invalid story settings');
  return respData(
    await storybooks.create({ userId: session.user.id, ...parsed.data })
  );
}

export const Route = createFileRoute('/api/storybooks')({
  server: { handlers: { GET, POST } },
});
