import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDisableAwsNetworkPerformanceMetricSubscriptionRouter = t.router({
  getActionDisableAwsNetworkPerformanceMetricSubscription: t.procedure
    .input(
      v.object({
        Source: v.optional(v.string()),
        Destination: v.optional(v.string()),
        Metric: v.optional(v.literal('aggregate-latency')),
        Statistic: v.optional(v.literal('p50')),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DisableAwsNetworkPerformanceMetricSubscription'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableAwsNetworkPerformanceMetricSubscription: t.procedure
    .input(
      v.object({
        Action: v.literal('DisableAwsNetworkPerformanceMetricSubscription'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
