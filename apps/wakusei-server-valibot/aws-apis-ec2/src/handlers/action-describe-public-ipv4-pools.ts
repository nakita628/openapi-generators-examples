import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema, Ipv4PoolEc2IdSchema } from '../components'

export const getActionDescribePublicIpv4Pools = os
  .route({
    method: 'GET',
    path: '/#Action=DescribePublicIpv4Pools',
    description: 'Describes the specified IPv4 address pools.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      PoolId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([Ipv4PoolEc2IdSchema, v.any()])),
        ),
      ),
      NextToken: v.optional(v.string()),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(10),
        ),
      ),
      Filter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([FilterSchema, v.any()])),
        ),
      ),
      Action: v.literal('DescribePublicIpv4Pools'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribePublicIpv4Pools'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
