import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionEnableAwsNetworkPerformanceMetricSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=EnableAwsNetworkPerformanceMetricSubscription',
    description: 'Enables Infrastructure Performance subscriptions.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Source: z.string().exactOptional(),
      Destination: z.string().exactOptional(),
      Metric: z.literal('aggregate-latency').exactOptional(),
      Statistic: z.literal('p50').exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('EnableAwsNetworkPerformanceMetricSubscription'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionEnableAwsNetworkPerformanceMetricSubscription = os
  .route({
    method: 'POST',
    path: '/#Action=EnableAwsNetworkPerformanceMetricSubscription',
    description: 'Enables Infrastructure Performance subscriptions.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('EnableAwsNetworkPerformanceMetricSubscription'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
