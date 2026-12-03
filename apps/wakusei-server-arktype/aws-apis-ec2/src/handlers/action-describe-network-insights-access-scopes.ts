import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, NetworkInsightsAccessScopeIdSchema } from '../components'

export const getActionDescribeNetworkInsightsAccessScopes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeNetworkInsightsAccessScopes',
    description: 'Describes the specified Network Access Scopes.',
    successDescription: 'Success',
  })
  .input(
    type({
      'NetworkInsightsAccessScopeId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(NetworkInsightsAccessScopeIdSchema).and('unknown')).array(),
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
      Action: type("'DescribeNetworkInsightsAccessScopes'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeNetworkInsightsAccessScopes = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeNetworkInsightsAccessScopes',
    description: 'Describes the specified Network Access Scopes.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeNetworkInsightsAccessScopes'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
