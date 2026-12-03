import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyUsageLimitRouter = t.router({
  getActionModifyUsageLimit: t.procedure
    .input(
      v.object({
        UsageLimitId: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Amount: v.optional(v.pipe(v.number(), v.integer())),
        BreachAction: v.optional(v.picklist(['log', 'emit-metric', 'disable'])),
        Action: v.literal('ModifyUsageLimit'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyUsageLimit: t.procedure
    .input(v.object({ Action: v.literal('ModifyUsageLimit'), Version: v.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
