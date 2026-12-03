import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteQueueRouter = t.router({
  postActionDeleteQueue: t.procedure
    .input(v.object({ Action: v.literal('DeleteQueue'), Version: v.literal('2012-11-05') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
