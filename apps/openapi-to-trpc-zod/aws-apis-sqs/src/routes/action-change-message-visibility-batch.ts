import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionChangeMessageVisibilityBatchRouter = t.router({
  postActionChangeMessageVisibilityBatch: t.procedure
    .input(
      z.object({
        Action: z.literal('ChangeMessageVisibilityBatch'),
        Version: z.literal('2012-11-05'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
