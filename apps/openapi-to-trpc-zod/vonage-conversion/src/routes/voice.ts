import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const voiceRouter = t.router({
  postVoice: t.procedure
    .input(
      z.object({
        'message-id': z.string(),
        delivered: z.union([z.literal(true), z.literal(false), z.literal(0), z.literal(1)]),
        timestamp: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
