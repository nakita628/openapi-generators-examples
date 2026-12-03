import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDisableAwsNetworkPerformanceMetricSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=DisableAwsNetworkPerformanceMetricSubscription',
    description: 'Disables Infrastructure Performance metric subscriptions.',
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
      Action: type("'DisableAwsNetworkPerformanceMetricSubscription'"),
      Version: type("'2016-11-15'"),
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
    type({
      Action: type("'DisableAwsNetworkPerformanceMetricSubscription'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
