import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeAggregateIdFormatRouter = t.router({
  getActionDescribeAggregateIdFormat: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DescribeAggregateIdFormat'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAggregateIdFormat: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeAggregateIdFormat'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
