import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDisableAwsNetworkPerformanceMetricSubscriptionRouter = t.router({
  getActionDisableAwsNetworkPerformanceMetricSubscription: t.procedure
    .input(
      z.object({
        Source: z.string().exactOptional(),
        Destination: z.string().exactOptional(),
        Metric: z.literal('aggregate-latency').exactOptional(),
        Statistic: z.literal('p50').exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DisableAwsNetworkPerformanceMetricSubscription'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableAwsNetworkPerformanceMetricSubscription: t.procedure
    .input(
      z.object({
        Action: z.literal('DisableAwsNetworkPerformanceMetricSubscription'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
