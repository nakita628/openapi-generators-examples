import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteListenerRouter = t.router({
  getActionDeleteListener: t.procedure
    .input(
      v.object({
        ListenerArn: v.string(),
        Action: v.literal('DeleteListener'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteListener: t.procedure
    .input(v.object({ Action: v.literal('DeleteListener'), Version: v.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
