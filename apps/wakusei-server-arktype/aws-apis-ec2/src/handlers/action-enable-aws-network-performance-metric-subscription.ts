import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionEnableAwsNetworkPerformanceMetricSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=EnableAwsNetworkPerformanceMetricSubscription',
    description: 'Enables Infrastructure Performance subscriptions.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Source?': type('string'),
      'Destination?': type('string'),
      'Metric?': type("'aggregate-latency'"),
      'Statistic?': type("'p50'"),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'EnableAwsNetworkPerformanceMetricSubscription'"),
      Version: type("'2016-11-15'"),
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
    type({
      Action: type("'EnableAwsNetworkPerformanceMetricSubscription'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
