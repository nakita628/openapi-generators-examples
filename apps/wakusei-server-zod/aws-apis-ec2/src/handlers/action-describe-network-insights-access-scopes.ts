import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, NetworkInsightsAccessScopeIdSchema } from '../components'

export const getActionDescribeNetworkInsightsAccessScopes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeNetworkInsightsAccessScopes',
    description: 'Describes the specified Network Access Scopes.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NetworkInsightsAccessScopeId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(NetworkInsightsAccessScopeIdSchema, z.any())),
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
      Action: z.literal('DescribeNetworkInsightsAccessScopes'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeNetworkInsightsAccessScopes'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
