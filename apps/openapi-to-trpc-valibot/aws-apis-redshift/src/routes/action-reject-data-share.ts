import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionRejectDataShareRouter = t.router({
  getActionRejectDataShare: t.procedure
    .input(
      v.object({
        DataShareArn: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Action: v.literal('RejectDataShare'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRejectDataShare: t.procedure
    .input(v.object({ Action: v.literal('RejectDataShare'), Version: v.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
