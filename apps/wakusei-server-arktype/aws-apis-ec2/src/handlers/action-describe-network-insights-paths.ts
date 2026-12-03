import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, NetworkInsightsPathIdSchema } from '../components'

export const getActionDescribeNetworkInsightsPaths = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeNetworkInsightsPaths',
    description: 'Describes one or more of your paths.',
    successDescription: 'Success',
  })
  .input(
    type({
      'NetworkInsightsPathId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(NetworkInsightsPathIdSchema).and('unknown')).array(),
      ),
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'NextToken?': type('string'),
      Action: type("'DescribeNetworkInsightsPaths'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeNetworkInsightsPaths = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeNetworkInsightsPaths',
    description: 'Describes one or more of your paths.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeNetworkInsightsPaths'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
