import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, NetworkInsightsPathIdSchema } from '../components'

export const getActionDescribeNetworkInsightsPaths = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeNetworkInsightsPaths',
    description: 'Describes one or more of your paths.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NetworkInsightsPathId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(NetworkInsightsPathIdSchema, z.any())),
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
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeNetworkInsightsPaths'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeNetworkInsightsPaths'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
