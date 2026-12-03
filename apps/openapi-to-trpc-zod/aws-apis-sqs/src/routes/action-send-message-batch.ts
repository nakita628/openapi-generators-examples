import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionSendMessageBatchRouter = t.router({
  postActionSendMessageBatch: t.procedure
    .input(z.object({ Action: z.literal('SendMessageBatch'), Version: z.literal('2012-11-05') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
