import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const voiceRouter = t.router({
  postVoice: t.procedure
    .input(
      v.object({
        to: v.string(),
        text: v.pipe(v.string(), v.maxCodePoints(10000)),
        xml: v.optional(v.union([v.literal(1), v.literal(0)])),
        from: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
