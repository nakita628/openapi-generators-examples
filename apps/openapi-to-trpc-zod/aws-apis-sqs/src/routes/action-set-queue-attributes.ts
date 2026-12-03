import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionSetQueueAttributesRouter = t.router({
  postActionSetQueueAttributes: t.procedure
    .input(z.object({ Action: z.literal('SetQueueAttributes'), Version: z.literal('2012-11-05') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
