import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionReceiveMessageRouter = t.router({
  postActionReceiveMessage: t.procedure
    .input(v.object({ Action: v.literal('ReceiveMessage'), Version: v.literal('2012-11-05') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
