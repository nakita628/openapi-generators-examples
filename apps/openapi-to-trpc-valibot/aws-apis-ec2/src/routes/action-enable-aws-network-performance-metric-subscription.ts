import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionEnableAwsNetworkPerformanceMetricSubscriptionRouter = t.router({
  getActionEnableAwsNetworkPerformanceMetricSubscription: t.procedure
    .input(
      v.object({
        Source: v.optional(v.string()),
        Destination: v.optional(v.string()),
        Metric: v.optional(v.literal('aggregate-latency')),
        Statistic: v.optional(v.literal('p50')),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('EnableAwsNetworkPerformanceMetricSubscription'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableAwsNetworkPerformanceMetricSubscription: t.procedure
    .input(
      v.object({
        Action: v.literal('EnableAwsNetworkPerformanceMetricSubscription'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
