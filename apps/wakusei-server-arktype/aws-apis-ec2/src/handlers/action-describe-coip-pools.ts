import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, Ipv4PoolCoipIdSchema } from '../components'

export const getActionDescribeCoipPools = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeCoipPools',
    description:
      'Describes the specified customer-owned address pools or all of your customer-owned address pools.',
    successDescription: 'Success',
  })
  .input(
    type({
      'PoolId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(Ipv4PoolCoipIdSchema).and('unknown')).array(),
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
        .to('number.integer >= 5 & number.integer <= 1000'),
      'NextToken?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DescribeCoipPools'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeCoipPools = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeCoipPools',
    description:
      'Describes the specified customer-owned address pools or all of your customer-owned address pools.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeCoipPools'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
