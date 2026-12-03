import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAwsNetworkPerformanceMetricSubscriptionsRouter = t.router({
  getActionDescribeAwsNetworkPerformanceMetricSubscriptions: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))),
        NextToken: v.optional(v.string()),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DescribeAwsNetworkPerformanceMetricSubscriptions'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAwsNetworkPerformanceMetricSubscriptions: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeAwsNetworkPerformanceMetricSubscriptions'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
