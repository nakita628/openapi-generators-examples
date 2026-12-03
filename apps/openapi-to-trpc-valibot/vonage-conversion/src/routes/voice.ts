import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const voiceRouter = t.router({
  postVoice: t.procedure
    .input(
      v.object({
        'message-id': v.string(),
        delivered: v.union([v.literal(true), v.literal(false), v.literal(0), v.literal(1)]),
        timestamp: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
