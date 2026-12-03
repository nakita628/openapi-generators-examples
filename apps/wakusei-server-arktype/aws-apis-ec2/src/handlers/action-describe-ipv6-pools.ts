import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, Ipv6PoolEc2IdSchema } from '../components'

export const getActionDescribeIpv6Pools = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeIpv6Pools',
    description: 'Describes your IPv6 address pools.',
    successDescription: 'Success',
  })
  .input(
    type({
      'PoolId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(Ipv6PoolEc2IdSchema).and('unknown')).array(),
      ),
      'NextToken?': type('string'),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      Action: type("'DescribeIpv6Pools'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeIpv6Pools = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeIpv6Pools',
    description: 'Describes your IPv6 address pools.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeIpv6Pools'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
