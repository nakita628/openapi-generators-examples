import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRejectDataShareRouter = t.router({
  getActionRejectDataShare: t.procedure
    .input(
      z.object({
        DataShareArn: z.string().max(2147483647),
        Action: z.literal('RejectDataShare'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRejectDataShare: t.procedure
    .input(z.object({ Action: z.literal('RejectDataShare'), Version: z.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
