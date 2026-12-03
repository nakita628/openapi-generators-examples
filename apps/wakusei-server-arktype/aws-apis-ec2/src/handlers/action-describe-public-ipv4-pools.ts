import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, Ipv4PoolEc2IdSchema } from '../components'

export const getActionDescribePublicIpv4Pools = os
  .route({
    method: 'GET',
    path: '/#Action=DescribePublicIpv4Pools',
    description: 'Describes the specified IPv4 address pools.',
    successDescription: 'Success',
  })
  .input(
    type({
      'PoolId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(Ipv4PoolEc2IdSchema).and('unknown')).array(),
      ),
      'NextToken?': type('string'),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10'),
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      Action: type("'DescribePublicIpv4Pools'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribePublicIpv4Pools = os
  .route({
    method: 'POST',
    path: '/#Action=DescribePublicIpv4Pools',
    description: 'Describes the specified IPv4 address pools.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribePublicIpv4Pools'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
