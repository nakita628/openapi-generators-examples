import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionPurgeQueueRouter = t.router({
  postActionPurgeQueue: t.procedure
    .input(z.object({ Action: z.literal('PurgeQueue'), Version: z.literal('2012-11-05') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
