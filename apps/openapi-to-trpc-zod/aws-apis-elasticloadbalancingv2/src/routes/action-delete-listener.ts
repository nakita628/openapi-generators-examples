import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteListenerRouter = t.router({
  getActionDeleteListener: t.procedure
    .input(
      z.object({
        ListenerArn: z.string(),
        Action: z.literal('DeleteListener'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteListener: t.procedure
    .input(z.object({ Action: z.literal('DeleteListener'), Version: z.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
