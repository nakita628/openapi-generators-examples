import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AiSessionsSchema } from '../components'

const t = initTRPC.create()

export const aiSessionsRouter = t.router({
  getAiSessions: t.procedure
    .input(
      v.object({
        source: v.literal('api'),
        marker: v.optional(v.string()),
        sort: v.optional(v.picklist(['created_at', 'updated_at', 'name']), 'updated_at'),
        direction: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          100,
        ),
        client_ids: v.optional(v.array(v.string())),
      }),
    )
    .output(AiSessionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiSessionsAiSessionId: t.procedure
    .input(v.object({ ai_session_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
