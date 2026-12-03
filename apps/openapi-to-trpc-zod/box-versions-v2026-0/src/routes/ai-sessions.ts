import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AiSessionsSchema } from '../components'

const t = initTRPC.create()

export const aiSessionsRouter = t.router({
  getAiSessions: t.procedure
    .input(
      z.object({
        source: z.literal('api'),
        marker: z.string().exactOptional(),
        sort: z.enum(['created_at', 'updated_at', 'name']).default('updated_at').exactOptional(),
        direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z.int32().min(1).default(100).exactOptional(),
        client_ids: z.array(z.string()).exactOptional(),
      }),
    )
    .output(AiSessionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiSessionsAiSessionId: t.procedure
    .input(z.object({ ai_session_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
