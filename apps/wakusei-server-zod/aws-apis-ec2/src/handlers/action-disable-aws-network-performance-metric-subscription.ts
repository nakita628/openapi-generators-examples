import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDisableAwsNetworkPerformanceMetricSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=DisableAwsNetworkPerformanceMetricSubscription',
    description: 'Disables Infrastructure Performance metric subscriptions.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Source: z.string().exactOptional(),
      Destination: z.string().exactOptional(),
      Metric: z.literal('aggregate-latency').exactOptional(),
      Statistic: z.literal('p50').exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DisableAwsNetworkPerformanceMetricSubscription'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisableAwsNetworkPerformanceMetricSubscription = os
  .route({
    method: 'POST',
    path: '/#Action=DisableAwsNetworkPerformanceMetricSubscription',
    description: 'Disables Infrastructure Performance metric subscriptions.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DisableAwsNetworkPerformanceMetricSubscription'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
