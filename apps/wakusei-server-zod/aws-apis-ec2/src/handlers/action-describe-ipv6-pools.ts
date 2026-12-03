import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, Ipv6PoolEc2IdSchema } from '../components'

export const getActionDescribeIpv6Pools = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeIpv6Pools',
    description: 'Describes your IPv6 address pools.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      PoolId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(Ipv6PoolEc2IdSchema, z.any())),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('DescribeIpv6Pools'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeIpv6Pools'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
