import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      PoolId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(Ipv4PoolCoipIdSchema, z.any())),
        )
        .exactOptional(),
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(5).max(1000),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DescribeCoipPools'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeCoipPools'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
