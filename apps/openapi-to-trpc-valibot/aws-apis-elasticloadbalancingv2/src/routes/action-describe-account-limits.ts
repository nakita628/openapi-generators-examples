import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeAccountLimitsRouter = t.router({
  getActionDescribeAccountLimits: t.procedure
    .input(
      v.object({
        Marker: v.optional(v.string()),
        PageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(400))),
        Action: v.literal('DescribeAccountLimits'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAccountLimits: t.procedure
    .input(
      v.object({ Action: v.literal('DescribeAccountLimits'), Version: v.literal('2015-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
