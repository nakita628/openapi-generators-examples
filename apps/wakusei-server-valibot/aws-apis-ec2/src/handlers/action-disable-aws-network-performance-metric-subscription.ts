import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDisableAwsNetworkPerformanceMetricSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=DisableAwsNetworkPerformanceMetricSubscription',
    description: 'Disables Infrastructure Performance metric subscriptions.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Source: v.optional(v.string()),
      Destination: v.optional(v.string()),
      Metric: v.optional(v.literal('aggregate-latency')),
      Statistic: v.optional(v.literal('p50')),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DisableAwsNetworkPerformanceMetricSubscription'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('DisableAwsNetworkPerformanceMetricSubscription'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
