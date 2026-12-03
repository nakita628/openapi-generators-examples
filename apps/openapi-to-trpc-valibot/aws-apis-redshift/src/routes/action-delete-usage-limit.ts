import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteUsageLimitRouter = t.router({
  getActionDeleteUsageLimit: t.procedure
    .input(
      v.object({
        UsageLimitId: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Action: v.literal('DeleteUsageLimit'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteUsageLimit: t.procedure
    .input(v.object({ Action: v.literal('DeleteUsageLimit'), Version: v.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
