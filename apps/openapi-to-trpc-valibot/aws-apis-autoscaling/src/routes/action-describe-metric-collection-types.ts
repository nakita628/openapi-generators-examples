import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeMetricCollectionTypesRouter = t.router({
  getActionDescribeMetricCollectionTypes: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeMetricCollectionTypes'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeMetricCollectionTypes: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeMetricCollectionTypes'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
