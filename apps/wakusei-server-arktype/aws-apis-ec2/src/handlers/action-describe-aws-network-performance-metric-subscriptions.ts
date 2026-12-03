import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

export const getActionDescribeAwsNetworkPerformanceMetricSubscriptions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeAwsNetworkPerformanceMetricSubscriptions',
    description: 'Describes the current Infrastructure Performance metric subscriptions.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'NextToken?': type('string'),
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DescribeAwsNetworkPerformanceMetricSubscriptions'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeAwsNetworkPerformanceMetricSubscriptions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeAwsNetworkPerformanceMetricSubscriptions',
    description: 'Describes the current Infrastructure Performance metric subscriptions.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeAwsNetworkPerformanceMetricSubscriptions'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
